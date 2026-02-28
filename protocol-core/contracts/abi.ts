export const creditEngineAbi = [
	{
		"inputs": [],
		"name": "Unauthorized",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousManager",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newManager",
				"type": "address"
			}
		],
		"name": "ManagerUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint16",
				"name": "oldScore",
				"type": "uint16"
			},
			{
				"indexed": false,
				"internalType": "uint16",
				"name": "newScore",
				"type": "uint16"
			},
			{
				"indexed": false,
				"internalType": "bytes32",
				"name": "reason",
				"type": "bytes32"
			}
		],
		"name": "ScoreUpdated",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			}
		],
		"name": "initializeProfile",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "uint128",
				"name": "repaidUsd",
				"type": "uint128"
			},
			{
				"internalType": "bool",
				"name": "onTime",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "defaulted",
				"type": "bool"
			}
		],
		"name": "onLoanClosed",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "uint128",
				"name": "principalUsd",
				"type": "uint128"
			}
		],
		"name": "onLoanOpened",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_manager",
				"type": "address"
			}
		],
		"name": "setManager",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_manager",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			}
		],
		"name": "getActiveDebtUsd",
		"outputs": [
			{
				"internalType": "uint128",
				"name": "",
				"type": "uint128"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "uint128",
				"name": "poolCapUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "tierCapUsd",
				"type": "uint128"
			}
		],
		"name": "getBorrowLimitUsd",
		"outputs": [
			{
				"internalType": "uint128",
				"name": "",
				"type": "uint128"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			}
		],
		"name": "getProfile",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "score",
				"type": "uint16"
			},
			{
				"internalType": "uint128",
				"name": "activeDebtUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "totalBorrowedUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "totalRepaidUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint32",
				"name": "successfulLoans",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "lateLoans",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "defaults",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "onTimeStreak",
				"type": "uint32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			}
		],
		"name": "getScore",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "",
				"type": "uint16"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "INITIAL_SCORE",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "",
				"type": "uint16"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "manager",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "MAX_DEBT_TO_SCORE_MULTIPLIER_USD",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "",
				"type": "uint16"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "profiles",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "score",
				"type": "uint16"
			},
			{
				"internalType": "uint32",
				"name": "successfulLoans",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "lateLoans",
				"type": "uint32"
			},
			{
				"internalType": "uint32",
				"name": "defaults",
				"type": "uint32"
			},
			{
				"internalType": "uint128",
				"name": "totalBorrowedUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "totalRepaidUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "activeDebtUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint64",
				"name": "lastScoreUpdate",
				"type": "uint64"
			},
			{
				"internalType": "uint32",
				"name": "onTimeStreak",
				"type": "uint32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "SCORE_MAX",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "",
				"type": "uint16"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "SCORE_MIN",
		"outputs": [
			{
				"internalType": "uint16",
				"name": "",
				"type": "uint16"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]



export const identityRegistryAbi =[
	{
		"inputs": [],
		"name": "CannotUnlinkPrimaryWallet",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "DuplicateIdentity",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidProof",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidSignalContext",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotCoordinator",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ProofReplay",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "UnauthorizedWallet",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "UnknownWallet",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "WalletAlreadyLinked",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "actionNullifier",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "actionContextHash",
				"type": "bytes32"
			}
		],
		"name": "ActionNullifierConsumed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "coordinator",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isEnabled",
				"type": "bool"
			}
		],
		"name": "CoordinatorUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "identityNullifier",
				"type": "bytes32"
			}
		],
		"name": "IdentityNullifierConsumed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"name": "IdentityRegistered",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "previousRoot",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "newRoot",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "leafIndex",
				"type": "uint256"
			}
		],
		"name": "MerkleRootUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"name": "WalletLinked",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"name": "WalletUnlinked",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			},
			{
				"internalType": "bytes32",
				"name": "actionNullifier",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "actionContextHash",
				"type": "bytes32"
			}
		],
		"name": "consumeActionNullifier",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "newWallet",
				"type": "address"
			}
		],
		"name": "linkWallet",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "identityNullifier",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "signalHash",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			},
			{
				"internalType": "bytes32",
				"name": "identityCommitment",
				"type": "bytes32"
			},
			{
				"internalType": "uint256",
				"name": "nonce",
				"type": "uint256"
			}
		],
		"name": "registerIdentity",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "coordinator",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "enabled",
				"type": "bool"
			}
		],
		"name": "setCoordinator",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"name": "unlinkWallet",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "_protocolIdHash",
				"type": "bytes32"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "anonIdExists",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "nonce",
				"type": "uint256"
			}
		],
		"name": "computeRegisterSignalHash",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "consumedActionNullifier",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "consumedIdentityNullifier",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"name": "getAnonId",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getMerkleRoot",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "identityVersion",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "isCoordinator",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "identityNullifier",
				"type": "bytes32"
			}
		],
		"name": "isIdentityNullifierConsumed",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "isLinkedWallet",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "leafCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "merkleRoot",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "identitySecret",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "actionContextHash",
				"type": "bytes32"
			}
		],
		"name": "previewActionNullifier",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "pure",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "identityNullifier",
				"type": "bytes32"
			}
		],
		"name": "previewAnonId",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "identitySecret",
				"type": "bytes32"
			}
		],
		"name": "previewIdentityCommitment",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "pure",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "primaryWallet",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "protocolIdHash",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "walletToAnonId",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]

export const lendingPoolAbi = [
	{
		"inputs": [],
		"name": "InsufficientLiquidity",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InsufficientShares",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "Unauthorized",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "assets",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "shares",
				"type": "uint256"
			}
		],
		"name": "Deposited",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "loanId",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "LoanFunded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "loanId",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "LoanRepaid",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousManager",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newManager",
				"type": "address"
			}
		],
		"name": "ManagerUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "assets",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "shares",
				"type": "uint256"
			}
		],
		"name": "Withdrawn",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "deposit",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "shares",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "loanId",
				"type": "bytes32"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "fundLoan",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "loanId",
				"type": "bytes32"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "repayLoan",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_manager",
				"type": "address"
			}
		],
		"name": "setManager",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "assets",
				"type": "uint256"
			}
		],
		"name": "withdraw",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "sharesBurned",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_manager",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "availableLiquidity",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "manager",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "reserveUsd",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "sharesOf",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalAssets",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalBorrows",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "totalShares",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]


export const protocolCoordinatorAbi = [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_identityRegistry",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_creditEngine",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_lendingPool",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_vaultFactory",
				"type": "address"
			},
			{
				"internalType": "uint128",
				"name": "_poolGlobalBorrowCapUsd",
				"type": "uint128"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "BorrowLimitExceeded",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InsufficientLiquidity",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "Unauthorized",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "UnknownIdentity",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint128",
				"name": "amountUsd",
				"type": "uint128"
			},
			{
				"indexed": false,
				"internalType": "uint64",
				"name": "dueAt",
				"type": "uint64"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "vaultId",
				"type": "uint256"
			}
		],
		"name": "Borrowed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint128",
				"name": "oldCap",
				"type": "uint128"
			},
			{
				"indexed": false,
				"internalType": "uint128",
				"name": "newCap",
				"type": "uint128"
			}
		],
		"name": "PoolGlobalBorrowCapUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint128",
				"name": "amountUsd",
				"type": "uint128"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "onTime",
				"type": "bool"
			}
		],
		"name": "Repaid",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint128",
				"name": "amountUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint64",
				"name": "dueAt",
				"type": "uint64"
			},
			{
				"internalType": "bytes32",
				"name": "actionNullifier",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "actionContextHash",
				"type": "bytes32"
			}
		],
		"name": "borrow",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "vaultId",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "creditEngine",
		"outputs": [
			{
				"internalType": "contract ICreditEngine",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"name": "getAccountSnapshot",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "uint16",
				"name": "score",
				"type": "uint16"
			},
			{
				"internalType": "uint128",
				"name": "activeDebtUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "borrowLimitUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint256",
				"name": "availableLiquidityUsd",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "totalBorrowsUsd",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "merkleLeafCount",
				"type": "uint256"
			},
			{
				"internalType": "bytes32",
				"name": "merkleRoot",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "identityRegistry",
		"outputs": [
			{
				"internalType": "contract IIdentityRegistry",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "lendingPool",
		"outputs": [
			{
				"internalType": "contract ILendingPool",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "nonce",
				"type": "uint256"
			}
		],
		"name": "previewBorrowActionContext",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "nonce",
				"type": "uint256"
			}
		],
		"name": "previewRepayActionContext",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "poolGlobalBorrowCapUsd",
		"outputs": [
			{
				"internalType": "uint128",
				"name": "",
				"type": "uint128"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint128",
				"name": "amountUsd",
				"type": "uint128"
			},
			{
				"internalType": "bool",
				"name": "onTime",
				"type": "bool"
			},
			{
				"internalType": "bytes32",
				"name": "actionNullifier",
				"type": "bytes32"
			},
			{
				"internalType": "bytes32",
				"name": "actionContextHash",
				"type": "bytes32"
			}
		],
		"name": "repay",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint128",
				"name": "newCap",
				"type": "uint128"
			}
		],
		"name": "setPoolGlobalBorrowCapUsd",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "vaultFactory",
		"outputs": [
			{
				"internalType": "contract IVaultFactory",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]



export const vaultFactoryAbi = [
	{
		"inputs": [],
		"name": "InvalidStateTransition",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "Unauthorized",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousManager",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newManager",
				"type": "address"
			}
		],
		"name": "ManagerUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "vaultId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "uint128",
				"name": "principalUsd",
				"type": "uint128"
			},
			{
				"indexed": false,
				"internalType": "uint128",
				"name": "collateralUsd",
				"type": "uint128"
			},
			{
				"indexed": false,
				"internalType": "uint64",
				"name": "dueAt",
				"type": "uint64"
			}
		],
		"name": "VaultCreated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "vaultId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "enum VaultFactory.VaultState",
				"name": "previousState",
				"type": "uint8"
			},
			{
				"indexed": false,
				"internalType": "enum VaultFactory.VaultState",
				"name": "newState",
				"type": "uint8"
			}
		],
		"name": "VaultStateChanged",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "borrower",
				"type": "address"
			},
			{
				"internalType": "uint128",
				"name": "principalUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "collateralUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint64",
				"name": "dueAt",
				"type": "uint64"
			}
		],
		"name": "createVault",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "vaultId",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_manager",
				"type": "address"
			}
		],
		"name": "setManager",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "vaultId",
				"type": "uint256"
			},
			{
				"internalType": "enum VaultFactory.VaultState",
				"name": "next",
				"type": "uint8"
			}
		],
		"name": "setVaultState",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_manager",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "vaultId",
				"type": "uint256"
			}
		],
		"name": "getVault",
		"outputs": [
			{
				"components": [
					{
						"internalType": "bytes32",
						"name": "anonId",
						"type": "bytes32"
					},
					{
						"internalType": "address",
						"name": "borrower",
						"type": "address"
					},
					{
						"internalType": "uint128",
						"name": "principalUsd",
						"type": "uint128"
					},
					{
						"internalType": "uint128",
						"name": "collateralUsd",
						"type": "uint128"
					},
					{
						"internalType": "uint64",
						"name": "createdAt",
						"type": "uint64"
					},
					{
						"internalType": "uint64",
						"name": "dueAt",
						"type": "uint64"
					},
					{
						"internalType": "enum VaultFactory.VaultState",
						"name": "state",
						"type": "uint8"
					}
				],
				"internalType": "struct VaultFactory.Vault",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "manager",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "vaultCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "vaults",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "anonId",
				"type": "bytes32"
			},
			{
				"internalType": "address",
				"name": "borrower",
				"type": "address"
			},
			{
				"internalType": "uint128",
				"name": "principalUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint128",
				"name": "collateralUsd",
				"type": "uint128"
			},
			{
				"internalType": "uint64",
				"name": "createdAt",
				"type": "uint64"
			},
			{
				"internalType": "uint64",
				"name": "dueAt",
				"type": "uint64"
			},
			{
				"internalType": "enum VaultFactory.VaultState",
				"name": "state",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]

