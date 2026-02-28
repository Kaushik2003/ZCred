// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract LendingPool {
    error InsufficientLiquidity();
    error InsufficientShares();
    error Unauthorized();

    event Deposited(address indexed owner, uint256 assets, uint256 shares);
    event Withdrawn(address indexed owner, uint256 assets, uint256 shares);
    event LoanFunded(bytes32 indexed loanId, uint256 amount);
    event LoanRepaid(bytes32 indexed loanId, uint256 amount);
    event ManagerUpdated(address indexed previousManager, address indexed newManager);

    address public immutable owner;
    address public manager;

    uint256 public totalAssets;
    uint256 public totalShares;
    uint256 public totalBorrows;
    uint256 public reserveUsd;

    mapping(address => uint256) public sharesOf;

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

    function deposit(uint256 amount) external returns (uint256 shares) {
        if (totalShares == 0 || totalAssets == 0) {
            shares = amount;
        } else {
            shares = (amount * totalShares) / totalAssets;
        }

        totalAssets += amount;
        totalShares += shares;
        sharesOf[msg.sender] += shares;
        reserveUsd += amount / 20;

        emit Deposited(msg.sender, amount, shares);
    }

    function withdraw(uint256 assets) external returns (uint256 sharesBurned) {
        if (totalAssets == 0 || totalShares == 0) revert InsufficientShares();

        sharesBurned = (assets * totalShares) / totalAssets;
        if (sharesBurned > sharesOf[msg.sender]) revert InsufficientShares();
        if (assets > availableLiquidity()) revert InsufficientLiquidity();

        sharesOf[msg.sender] -= sharesBurned;
        totalShares -= sharesBurned;
        totalAssets -= assets;

        emit Withdrawn(msg.sender, assets, sharesBurned);
    }

    function fundLoan(bytes32 loanId, uint256 amount) external onlyManager {
        if (amount > availableLiquidity()) revert InsufficientLiquidity();
        totalBorrows += amount;
        emit LoanFunded(loanId, amount);
    }

    function repayLoan(bytes32 loanId, uint256 amount) external onlyManager {
        if (amount > totalBorrows) {
            totalBorrows = 0;
        } else {
            totalBorrows -= amount;
        }
        totalAssets += amount;
        emit LoanRepaid(loanId, amount);
    }

    function availableLiquidity() public view returns (uint256) {
        return totalAssets - totalBorrows;
    }
}
