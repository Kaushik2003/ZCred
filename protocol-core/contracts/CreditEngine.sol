// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract CreditEngine {
    struct CreditProfile {
        uint16 score;
        uint32 successfulLoans;
        uint32 lateLoans;
        uint32 defaults;
        uint128 totalBorrowedUsd;
        uint128 totalRepaidUsd;
        uint128 activeDebtUsd;
        uint64 lastScoreUpdate;
        uint32 onTimeStreak;
    }

    error Unauthorized();

    event ScoreUpdated(bytes32 indexed anonId, uint16 oldScore, uint16 newScore, bytes32 reason);
    event ManagerUpdated(address indexed previousManager, address indexed newManager);

    uint16 public constant SCORE_MIN = 0;
    uint16 public constant SCORE_MAX = 1000;
    uint16 public constant INITIAL_SCORE = 300;
    uint16 public constant MAX_DEBT_TO_SCORE_MULTIPLIER_USD = 60;

    address public immutable owner;
    address public manager;

    mapping(bytes32 => CreditProfile) public profiles;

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

    function initializeProfile(bytes32 anonId) external onlyManager {
        CreditProfile storage p = profiles[anonId];
        if (p.lastScoreUpdate != 0) return;
        p.score = INITIAL_SCORE;
        p.lastScoreUpdate = uint64(block.timestamp);
    }

    function onLoanOpened(bytes32 anonId, uint128 principalUsd) external onlyManager {
        CreditProfile storage p = profiles[anonId];
        if (p.lastScoreUpdate == 0) {
            p.score = INITIAL_SCORE;
            p.lastScoreUpdate = uint64(block.timestamp);
        }
        p.totalBorrowedUsd += principalUsd;
        p.activeDebtUsd += principalUsd;
    }

    function onLoanClosed(bytes32 anonId, uint128 repaidUsd, bool onTime, bool defaulted) external onlyManager {
        CreditProfile storage p = profiles[anonId];
        uint16 oldScore = p.score;

        p.totalRepaidUsd += repaidUsd;
        if (repaidUsd <= p.activeDebtUsd) {
            p.activeDebtUsd -= repaidUsd;
        } else {
            p.activeDebtUsd = 0;
        }

        if (defaulted) {
            p.defaults += 1;
            p.onTimeStreak = 0;
            p.score = _clamp(int256(uint256(p.score)) - 200);
            emit ScoreUpdated(anonId, oldScore, p.score, keccak256("DEFAULT"));
            return;
        }

        if (onTime) {
            p.successfulLoans += 1;
            p.onTimeStreak += 1;
            uint16 bonus = uint16(20 + (p.onTimeStreak > 10 ? 10 : p.onTimeStreak));
            p.score = _clamp(int256(uint256(p.score)) + int256(uint256(bonus)));
            emit ScoreUpdated(anonId, oldScore, p.score, keccak256("ON_TIME"));
            return;
        }

        p.lateLoans += 1;
        p.onTimeStreak = 0;
        p.score = _clamp(int256(uint256(p.score)) - 35);
        emit ScoreUpdated(anonId, oldScore, p.score, keccak256("LATE"));
    }

    function getBorrowLimitUsd(bytes32 anonId, uint128 poolCapUsd, uint128 tierCapUsd) external view returns (uint128) {
        CreditProfile storage p = profiles[anonId];
        uint128 scoreLimit = uint128(uint256(p.score) * MAX_DEBT_TO_SCORE_MULTIPLIER_USD);
        uint128 limit = scoreLimit;
        if (tierCapUsd < limit) limit = tierCapUsd;
        if (poolCapUsd < limit) limit = poolCapUsd;
        return limit;
    }

    function getScore(bytes32 anonId) external view returns (uint16) {
        return profiles[anonId].score;
    }

    function getActiveDebtUsd(bytes32 anonId) external view returns (uint128) {
        return profiles[anonId].activeDebtUsd;
    }

    function getProfile(
        bytes32 anonId
    ) external view returns (uint16 score, uint128 activeDebtUsd, uint128 totalBorrowedUsd, uint128 totalRepaidUsd, uint32 successfulLoans, uint32 lateLoans, uint32 defaults, uint32 onTimeStreak) {
        CreditProfile storage p = profiles[anonId];
        return (p.score, p.activeDebtUsd, p.totalBorrowedUsd, p.totalRepaidUsd, p.successfulLoans, p.lateLoans, p.defaults, p.onTimeStreak);
    }

    function _clamp(int256 value) private pure returns (uint16) {
        if (value < int256(uint256(SCORE_MIN))) return SCORE_MIN;
        if (value > int256(uint256(SCORE_MAX))) return SCORE_MAX;
        return uint16(uint256(value));
    }
}
