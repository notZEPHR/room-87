'use client'

import React, {ReactNode} from 'react'
import NavBar from "@/app/(root)/_components/nav-bar";
import MobileTabBar from "@/app/(root)/_components/mobile-tab-bar";

const NavBarWrapper = ({ children }: { children: ReactNode }) => {
    return (
        <div className="min-h-screen transition-colors duration-200">
            <header className="hidden md:block py-4"><NavBar/></header>
            <main className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">{children}</main>
            <MobileTabBar/>
        </div>
    )
}
export default NavBarWrapper
