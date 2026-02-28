// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract IdentityRegistry {
    error InvalidProof();
    error InvalidSignalContext();
    error ProofReplay();
    error DuplicateIdentity();
    error WalletAlreadyLinked();
    error UnauthorizedWallet();
    error CannotUnlinkPrimaryWallet();
    error NotCoordinator();
    error UnknownWallet();

    event IdentityRegistered(bytes32 indexed anonId, address indexed wallet);
    event IdentityNullifierConsumed(bytes32 indexed identityNullifier);
    event ActionNullifierConsumed(bytes32 indexed anonId, bytes32 indexed actionNullifier, bytes32 indexed actionContextHash);
    event MerkleRootUpdated(bytes32 indexed previousRoot, bytes32 indexed newRoot, uint256 indexed leafIndex);
    event WalletLinked(bytes32 indexed anonId, address indexed wallet);
    event WalletUnlinked(bytes32 indexed anonId, address indexed wallet);
    event CoordinatorUpdated(address indexed coordinator, bool isEnabled);

    address public immutable owner;
    bytes32 public immutable protocolIdHash;
    uint256 public identityVersion;
    bytes32 public merkleRoot;
    uint256 public leafCount;

    mapping(bytes32 => bool) public consumedIdentityNullifier;
    mapping(bytes32 => bool) public consumedActionNullifier;
    mapping(bytes32 => bool) public anonIdExists;
    mapping(address => bytes32) public walletToAnonId;
    mapping(bytes32 => address) public primaryWallet;
    mapping(bytes32 => mapping(address => bool)) public isLinkedWallet;
    mapping(address => bool) public isCoordinator;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyCoordinator() {
        if (!isCoordinator[msg.sender]) revert NotCoordinator();
        _;
    }

    constructor(bytes32 _protocolIdHash) {
        owner = msg.sender;
        protocolIdHash = _protocolIdHash;
        identityVersion = 1;
        merkleRoot = bytes32(0);
    }

    function setCoordinator(address coordinator, bool enabled) external onlyOwner {
        isCoordinator[coordinator] = enabled;
        emit CoordinatorUpdated(coordinator, enabled);
    }

    function registerIdentity(
        bytes32 identityNullifier,
        bytes32 signalHash,
        address wallet,
        bytes32 identityCommitment,
        uint256 nonce
    ) external returns (bytes32 anonId) {
        if (wallet == address(0)) revert InvalidSignalContext();
        if (signalHash != computeRegisterSignalHash(wallet, nonce)) revert InvalidSignalContext();
        if (consumedIdentityNullifier[identityNullifier]) revert ProofReplay();

        consumedIdentityNullifier[identityNullifier] = true;
        emit IdentityNullifierConsumed(identityNullifier);

        anonId = _deriveAnonId(identityNullifier);
        if (anonIdExists[anonId]) revert DuplicateIdentity();
        if (walletToAnonId[wallet] != bytes32(0)) revert WalletAlreadyLinked();

        anonIdExists[anonId] = true;
        walletToAnonId[wallet] = anonId;
        primaryWallet[anonId] = wallet;
        isLinkedWallet[anonId][wallet] = true;

        _appendCommitment(identityCommitment);
        emit IdentityRegistered(anonId, wallet);
    }

    function consumeActionNullifier(
        address wallet,
        bytes32 actionNullifier,
        bytes32 actionContextHash
    ) external onlyCoordinator returns (bytes32 anonId) {
        anonId = walletToAnonId[wallet];
        if (anonId == bytes32(0)) revert UnknownWallet();
        if (consumedActionNullifier[actionNullifier]) revert ProofReplay();

        consumedActionNullifier[actionNullifier] = true;
        emit ActionNullifierConsumed(anonId, actionNullifier, actionContextHash);
    }

    function linkWallet(bytes32 anonId, address newWallet) external {
        if (!isLinkedWallet[anonId][msg.sender]) revert UnauthorizedWallet();
        if (newWallet == address(0)) revert InvalidSignalContext();
        if (walletToAnonId[newWallet] != bytes32(0)) revert WalletAlreadyLinked();

        walletToAnonId[newWallet] = anonId;
        isLinkedWallet[anonId][newWallet] = true;
        emit WalletLinked(anonId, newWallet);
    }

    function unlinkWallet(bytes32 anonId, address wallet) external {
        if (!isLinkedWallet[anonId][msg.sender]) revert UnauthorizedWallet();
        if (wallet == primaryWallet[anonId]) revert CannotUnlinkPrimaryWallet();
        if (!isLinkedWallet[anonId][wallet]) revert UnauthorizedWallet();

        isLinkedWallet[anonId][wallet] = false;
        walletToAnonId[wallet] = bytes32(0);
        emit WalletUnlinked(anonId, wallet);
    }

    function getAnonId(address wallet) external view returns (bytes32) {
        return walletToAnonId[wallet];
    }

    function isIdentityNullifierConsumed(bytes32 identityNullifier) external view returns (bool) {
        return consumedIdentityNullifier[identityNullifier];
    }

    function getMerkleRoot() external view returns (bytes32) {
        return merkleRoot;
    }

    function computeRegisterSignalHash(address wallet, uint256 nonce) public view returns (bytes32) {
        return keccak256(abi.encode(block.chainid, address(this), "REGISTER", wallet, nonce));
    }

    function previewAnonId(bytes32 identityNullifier) external view returns (bytes32) {
        return _deriveAnonId(identityNullifier);
    }

    function previewIdentityCommitment(bytes32 anonId, bytes32 identitySecret) external pure returns (bytes32) {
        return keccak256(abi.encode(anonId, identitySecret));
    }

    function previewActionNullifier(bytes32 identitySecret, bytes32 actionContextHash) external pure returns (bytes32) {
        return keccak256(abi.encode(identitySecret, actionContextHash));
    }

    function _deriveAnonId(bytes32 identityNullifier) internal view returns (bytes32) {
        return keccak256(abi.encode(identityNullifier, block.chainid, protocolIdHash, identityVersion));
    }

    function _appendCommitment(bytes32 identityCommitment) internal {
        bytes32 previousRoot = merkleRoot;
        merkleRoot = keccak256(abi.encode(previousRoot, identityCommitment, leafCount));
        emit MerkleRootUpdated(previousRoot, merkleRoot, leafCount);
        leafCount += 1;
    }
}
