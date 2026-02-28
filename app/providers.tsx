'use client';

import { ReactNode, useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { AnonAadhaarProvider } from '@anon-aadhaar/react';
import { config } from '../lib/config';

const queryClient = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        setReady(true);
    }, []);

    if (!ready) {
        return null;
    }

    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                <AnonAadhaarProvider _useTestAadhaar={true} _appName="ZCred">
                    {children}
                </AnonAadhaarProvider>
            </QueryClientProvider>
        </WagmiProvider>
    );
}
