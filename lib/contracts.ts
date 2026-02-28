import {
    creditEngineAbi,
    identityRegistryAbi,
    lendingPoolAbi,
    protocolCoordinatorAbi,
    vaultFactoryAbi
} from '../protocol-core/contracts/abi';

export const IDENTITY_REGISTRY_ADDRESS = process.env.NEXT_PUBLIC_IDENTITY_REGISTRY as `0x${string}`;
export const CREDIT_ENGINE_ADDRESS = process.env.NEXT_PUBLIC_CREDIT_ENGINE as `0x${string}`;
export const LENDING_POOL_ADDRESS = process.env.NEXT_PUBLIC_LENDING_POOL as `0x${string}`;
export const VAULT_FACTORY_ADDRESS = process.env.NEXT_PUBLIC_VAULT_FACTORY as `0x${string}`;
export const PROTOCOL_COORDINATOR_ADDRESS = process.env.NEXT_PUBLIC_PROTOCOL_COORDINATOR as `0x${string}`;

export {
    creditEngineAbi,
    identityRegistryAbi,
    lendingPoolAbi,
    protocolCoordinatorAbi,
    vaultFactoryAbi
};
