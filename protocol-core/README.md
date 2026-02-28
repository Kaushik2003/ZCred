# Protocol Core (MVP Scaffold)

This folder contains Solidity contracts for the Smart Collateral Protocol MVP:

- `IdentityRegistry.sol`: identity registration, replay-safe identity nullifier consumption, wallet linking, incremental Merkle root updates.
- `CreditEngine.sol`: score profile storage and borrow limit math.
- `LendingPool.sol`: minimal accounting layer for liquidity, borrows, and repayments.
- `VaultFactory.sol`: per-loan vault metadata and lifecycle transitions.
- `ProtocolCoordinator.sol`: orchestrates borrow/repay flows across identity, credit, pool, and vault modules.

Notes:

- This is an implementation starting point, not production-ready audited code.
- Hashing uses `keccak256` placeholders where Poseidon would be used in production circuits/contracts.
- Merkle root updates use a deterministic append model to keep MVP integration simple.

Manual deployment order:

1. `IdentityRegistry(protocolIdHash)`
2. `CreditEngine(manager=temp)` (set manager after coordinator deploy)
3. `LendingPool(manager=temp)` (set manager after coordinator deploy)
4. `VaultFactory(manager=temp)` (set manager after coordinator deploy)
5. `ProtocolCoordinator(identity, credit, pool, vault, poolGlobalBorrowCapUsd)`
6. Call `setCoordinator(coordinator, true)` on `IdentityRegistry`
7. Call `setManager(coordinator)` on `CreditEngine`, `LendingPool`, and `VaultFactory`
