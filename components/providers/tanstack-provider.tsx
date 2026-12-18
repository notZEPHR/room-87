"use client";

import React from "react";
import {environmentManager, MutationCache, QueryCache, QueryClient, QueryClientProvider,} from "@tanstack/react-query";
import {unstable_isUnrecognizedActionError} from "next/navigation";
import {ApiError} from "@/types/api";
import {gooeyToast} from "@/components/ui/goey-toaster";

const reportedAsDeploymentSkew = (error: unknown): boolean => {
    if (!unstable_isUnrecognizedActionError(error)) return false;

    gooeyToast.error("The app was updated. Refresh to continue.", {
        id: "deployment-skew",
        duration: Infinity,
        action: {
            label: "Refresh",
            onClick: () => window.location.reload(),
        },
    })
    return true;
}

function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                // 1. Sensible retry logic: retry 3 times with exponential backoff
                retry: (failureCount, error: any) => {
                    if (unstable_isUnrecognizedActionError(error)) return false;
                    if (error?.type === "NETWORK_ERROR") {
                        return failureCount < 2;
                    }
                    if (error instanceof ApiError && error.status < 500) return false;
                    return failureCount < 3;
                },
                // 2. staleTime and gcTime (formerly cacheTime)
                staleTime: 60 * 1000,
                gcTime: 5 * 60 * 1000,
                // 3. refetchOnWindowFocus
                refetchOnWindowFocus: true,
                // 4. networkMode
                networkMode: "always",
            },
            mutations: {
                networkMode: "always",
            },
        },
        // 5. Global Error Handling
        queryCache: new QueryCache({
            onError: (error) => {
                if (reportedAsDeploymentSkew(error)) return;
                if (error instanceof ApiError) {
                    if (error.status >= 500) {
                        gooeyToast.error(`Server Error: ${error.message}`);
                    }
                } else {
                    gooeyToast.error(error.message);
                }
            },
        }),
        mutationCache: new MutationCache({
            onError: (error) => {
                if (reportedAsDeploymentSkew(error)) return;
                if (error.message?.includes("timed out or was not allowed")) {
                    gooeyToast.error("Passkey setup was cancelled.")
                } else {
                    gooeyToast.error(error.message)
                }
            },
        }),
    });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
    if (environmentManager.isServer()) {
        return makeQueryClient();
    } else {
        if (!browserQueryClient) browserQueryClient = makeQueryClient();
        return browserQueryClient;
    }
}

interface TanstackProviderProps {
    children: React.ReactNode;
}

const TanstackProvider = ({children}: TanstackProviderProps) => {
    const queryClient = getQueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
};

export default TanstackProvider;