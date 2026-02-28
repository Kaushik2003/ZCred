// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IIdentityRegistry {
    function consumeActionNullifier(address wallet, bytes32 actionNullifier, bytes32 actionContextHash) external returns (bytes32 anonId);
    function getAnonId(address wallet) external view returns (bytes32);
    function getMerkleRoot() external view returns (bytes32);
    function leafCount() external view returns (uint256);
}

interface ICreditEngine {
    function initializeProfile(bytes32 anonId) external;
    function onLoanOpened(bytes32 anonId, uint128 principalUsd) external;
    function onLoanClosed(bytes32 anonId, uint128 repaidUsd, bool onTime, bool defaulted) external;
    function getBorrowLimitUsd(bytes32 anonId, uint128 poolCapUsd, uint128 tierCapUsd) external view returns (uint128);
    function getScore(bytes32 anonId) external view returns (uint16);
    function getActiveDebtUsd(bytes32 anonId) external view returns (uint128);
}

interface ILendingPool {
    function availableLiquidity() external view returns (uint256);
    function totalBorrows() external view returns (uint256);
    function fundLoan(bytes32 loanId, uint256 amount) external;
    function repayLoan(bytes32 loanId, uint256 amount) external;
}

interface IVaultFactory {
    function createVault(bytes32 anonId, address borrower, uint128 principalUsd, uint128 collateralUsd, uint64 dueAt) external returns (uint256);
}

contract ProtocolCoordinator {
    error Unauthorized();
    error UnknownIdentity();
    error BorrowLimitExceeded();
    error InsufficientLiquidity();

    event Borrowed(bytes32 indexed anonId, address indexed wallet, uint128 amountUsd, uint64 dueAt, uint256 vaultId);
    event Repaid(bytes32 indexed anonId, address indexed wallet, uint128 amountUsd, bool onTime);
    event PoolGlobalBorrowCapUpdated(uint128 oldCap, uint128 newCap);

    address public immutable owner;
    IIdentityRegistry public immutable identityRegistry;
    ICreditEngine public immutable creditEngine;
    ILendingPool public immutable lendingPool;
    IVaultFactory public immutable vaultFactory;

    uint128 public poolGlobalBorrowCapUsd;

    constructor(
        address _identityRegistry,
        address _creditEngine,
        address _lendingPool,
        address _vaultFactory,
        uint128 _poolGlobalBorrowCapUsd
    ) {
        owner = msg.sender;
        identityRegistry = IIdentityRegistry(_identityRegistry);
        creditEngine = ICreditEngine(_creditEngine);
        lendingPool = ILendingPool(_lendingPool);
        vaultFactory = IVaultFactory(_vaultFactory);
        poolGlobalBorrowCapUsd = _poolGlobalBorrowCapUsd;
    }

    modifier onlyOwner() {
        if (msg.sender != owner) revert Unauthorized();
        _;
    }

    function setPoolGlobalBorrowCapUsd(uint128 newCap) external onlyOwner {
        emit PoolGlobalBorrowCapUpdated(poolGlobalBorrowCapUsd, newCap);
        poolGlobalBorrowCapUsd = newCap;
    }

    function borrow(
        uint128 amountUsd,
        uint64 dueAt,
        bytes32 actionNullifier,
        bytes32 actionContextHash
    ) external returns (uint256 vaultId) {
        bytes32 anonId = identityRegistry.consumeActionNullifier(msg.sender, actionNullifier, actionContextHash);
        if (anonId == bytes32(0)) revert UnknownIdentity();

        creditEngine.initializeProfile(anonId);
        uint16 score = _assertBorrowAllowed(anonId, amountUsd);
        vaultId = _openLoan(anonId, msg.sender, amountUsd, dueAt, score);

        emit Borrowed(anonId, msg.sender, amountUsd, dueAt, vaultId);
    }

    function repay(
        uint128 amountUsd,
        bool onTime,
        bytes32 actionNullifier,
        bytes32 actionContextHash
    ) external {
        bytes32 anonId = identityRegistry.consumeActionNullifier(msg.sender, actionNullifier, actionContextHash);
        if (anonId == bytes32(0)) revert UnknownIdentity();

        creditEngine.onLoanClosed(anonId, amountUsd, onTime, false);
        lendingPool.repayLoan(_loanId(anonId, 0), amountUsd);

        emit Repaid(anonId, msg.sender, amountUsd, onTime);
    }

    function getAccountSnapshot(
        address wallet
    ) external view returns (
        bytes32 anonId,
        uint16 score,
        uint128 activeDebtUsd,
        uint128 borrowLimitUsd,
        uint256 availableLiquidityUsd,
        uint256 totalBorrowsUsd,
        uint256 merkleLeafCount,
        bytes32 merkleRoot
    ) {
        anonId = identityRegistry.getAnonId(wallet);
        if (anonId == bytes32(0)) {
            return (bytes32(0), 0, 0, 0, lendingPool.availableLiquidity(), lendingPool.totalBorrows(), identityRegistry.leafCount(), identityRegistry.getMerkleRoot());
        }

        score = creditEngine.getScore(anonId);
        activeDebtUsd = creditEngine.getActiveDebtUsd(anonId);

        uint128 tierCapUsd = _tierCapUsd(score);
        uint256 currentTotalBorrows = lendingPool.totalBorrows();
        uint128 poolCapRemaining = _poolCapRemaining(currentTotalBorrows);
        borrowLimitUsd = creditEngine.getBorrowLimitUsd(anonId, poolCapRemaining, tierCapUsd);

        availableLiquidityUsd = lendingPool.availableLiquidity();
        totalBorrowsUsd = currentTotalBorrows;
        merkleLeafCount = identityRegistry.leafCount();
        merkleRoot = identityRegistry.getMerkleRoot();
    }

    function previewBorrowActionContext(uint256 nonce) external view returns (bytes32) {
        return keccak256(abi.encode(block.chainid, address(this), "BORROW", msg.sender, nonce));
    }

    function previewRepayActionContext(uint256 nonce) external view returns (bytes32) {
        return keccak256(abi.encode(block.chainid, address(this), "REPAY", msg.sender, nonce));
    }

    function _assertBorrowAllowed(bytes32 anonId, uint128 amountUsd) private view returns (uint16 score) {
        score = creditEngine.getScore(anonId);
        uint128 activeDebtUsd = creditEngine.getActiveDebtUsd(anonId);

        uint256 currentTotalBorrows = lendingPool.totalBorrows();
        uint128 poolCapRemaining = _poolCapRemaining(currentTotalBorrows);
        uint128 tierCapUsd = _tierCapUsd(score);
        uint128 borrowLimit = creditEngine.getBorrowLimitUsd(anonId, poolCapRemaining, tierCapUsd);

        if (activeDebtUsd + amountUsd > borrowLimit) revert BorrowLimitExceeded();
        if (amountUsd > lendingPool.availableLiquidity()) revert InsufficientLiquidity();
    }

    function _openLoan(
        bytes32 anonId,
        address borrower,
        uint128 amountUsd,
        uint64 dueAt,
        uint16 score
    ) private returns (uint256 vaultId) {
        uint128 collateralUsd = _requiredCollateralUsd(amountUsd, score);
        vaultId = vaultFactory.createVault(anonId, borrower, amountUsd, collateralUsd, dueAt);
        creditEngine.onLoanOpened(anonId, amountUsd);
        lendingPool.fundLoan(_loanId(anonId, vaultId), amountUsd);
    }

    function _requiredCollateralUsd(uint128 amountUsd, uint16 score) private pure returns (uint128) {
        uint256 ratioBps;
        if (score < 200) ratioBps = 15000;
        else if (score < 400) ratioBps = 12500;
        else if (score < 600) ratioBps = 10000;
        else if (score < 800) ratioBps = 5000;
        else ratioBps = 0;

        return uint128((uint256(amountUsd) * ratioBps) / 10000);
    }

    function _tierCapUsd(uint16 score) private pure returns (uint128) {
        if (score < 200) return 500;
        if (score < 400) return 2000;
        if (score < 600) return 5000;
        if (score < 800) return 20000;
        return 50000;
    }

    function _loanId(bytes32 anonId, uint256 vaultId) private pure returns (bytes32) {
        return keccak256(abi.encode(anonId, vaultId));
    }

    function _poolCapRemaining(uint256 currentTotalBorrows) private view returns (uint128) {
        if (poolGlobalBorrowCapUsd <= currentTotalBorrows) return uint128(0);
        return poolGlobalBorrowCapUsd - uint128(currentTotalBorrows);
    }
}
