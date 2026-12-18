'use client'

import React from 'react'
import {dehydrate, HydrationBoundary, useQueryClient} from "@tanstack/react-query";

const Layout = ({ children }: LayoutProps<"/">) => {
    const queryClient = useQueryClient();

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {children}
        </HydrationBoundary>
    )
}
export default Layout
