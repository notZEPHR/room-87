'use client'

import React from 'react'
import {dehydrate, HydrationBoundary, useQueryClient} from "@tanstack/react-query";
import NavBarWrapper from "@/app/(root)/_components/nav-bar-wrapper";

const Layout = ({ children }: LayoutProps<"/">) => {
    const queryClient = useQueryClient();

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <NavBarWrapper>
                {children}
            </NavBarWrapper>
        </HydrationBoundary>
    )
}
export default Layout
