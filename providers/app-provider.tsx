"use client"

import { useState } from "react"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"

import { Toaster } from "sonner"
import { ThemeProvider } from "./theme-provider"

export const AppProviders = ({
    children
}: {
    children: React.ReactNode
}) => {
    const [queryClient] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 30_000,
                refetchOnWindowFocus: false,
                retry: 1,
            },
            mutations: {
                retry: 0
            }
        }
    }))

    return (
        <ThemeProvider>
            <QueryClientProvider
            client={queryClient}
            >
                {children}
                <Toaster
                position="top-right"
                richColors
                closeButton
                >

                </Toaster>
            </QueryClientProvider>
        </ThemeProvider>
    )
}