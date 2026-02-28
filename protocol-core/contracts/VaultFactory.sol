// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract VaultFactory {
    enum VaultState {
        Active,
        Repaid,
        Overdue,
        Liquidated,
        Defaulted,
        Cancelled
    }

    struct Vault {
        bytes32 anonId;
        address borrower;
        uint128 principalUsd;
        uint128 collateralUsd;
        uint64 createdAt;
        uint64 dueAt;
        VaultState state;
    }

    error Unauthorized();
    error InvalidStateTransition();

    event VaultCreated(uint256 indexed vaultId, bytes32 indexed anonId, uint128 principalUsd, uint128 collateralUsd, uint64 dueAt);
    event VaultStateChanged(uint256 indexed vaultId, VaultState previousState, VaultState newState);
    event ManagerUpdated(address indexed previousManager, address indexed newManager);

    address public immutable owner;
    address public manager;

    Vault[] public vaults;

    modifier onlyOwner() {
        if (msg.sender != owner) revert Unauthorized();
        _;
    }

    modifier onlyManager() {
        if (msg.sender != manager) revert Unauthorized();
        _;
    }

    constructor(address _manager) {
        owner = msg.sender;
        manager = _manager;
    }

    function setManager(address _manager) external onlyOwner {
        emit ManagerUpdated(manager, _manager);
        manager = _manager;
    }

    function createVault(
        bytes32 anonId,
        address borrower,
        uint128 principalUsd,
        uint128 collateralUsd,
        uint64 dueAt
    ) external onlyManager returns (uint256 vaultId) {
        vaultId = vaults.length;
        vaults.push(
            Vault({
                anonId: anonId,
                borrower: borrower,
                principalUsd: principalUsd,
                collateralUsd: collateralUsd,
                createdAt: uint64(block.timestamp),
                dueAt: dueAt,
                state: VaultState.Active
            })
        );
        emit VaultCreated(vaultId, anonId, principalUsd, collateralUsd, dueAt);
    }

    function setVaultState(uint256 vaultId, VaultState next) external onlyManager {
        Vault storage v = vaults[vaultId];
        VaultState prev = v.state;

        bool valid =
            (prev == VaultState.Active && (next == VaultState.Repaid || next == VaultState.Overdue || next == VaultState.Liquidated || next == VaultState.Defaulted)) ||
            (prev == VaultState.Overdue && (next == VaultState.Liquidated || next == VaultState.Defaulted));

        if (!valid) revert InvalidStateTransition();

        v.state = next;
        emit VaultStateChanged(vaultId, prev, next);
    }

    function getVault(uint256 vaultId) external view returns (Vault memory) {
        return vaults[vaultId];
    }

    function vaultCount() external view returns (uint256) {
        return vaults.length;
    }
}
