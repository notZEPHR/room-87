import React from 'react'
import Link from "next/link";
import {cn, isActivePath} from "@/lib/utils";
import {usePathname} from "next/navigation";
import { motion } from "motion/react";
import {navLinks, spring} from "@/constants/utils";

const ActiveBackdrop = () => {
    return (
        <>
            <motion.span
                layoutId="nav-pill"
                transition={spring}
                className="absolute inset-0 rounded-2xl bg-[#e6521a] text-black shadow-sm"
            />
        </>
    )
}
const NavBar = () => {
    const pathname = usePathname()

    return (
        <nav aria-label="Main" className="mx-auto flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#020202] p-1.5 text-sm">
            {navLinks.map(({ name, href, icon: Icon }) => {
                const active = isActivePath(pathname, href)
                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                            "relative flex h-9 items-center rounded-full px-4 font-medium transition-colors duration-200",
                            active ? "text-black" : "text-white/60 hover:text-white",
                        )}
                    >
                        {active && <ActiveBackdrop />}
                        <span className="relative z-10 flex items-center gap-2">
                            <Icon size={20} className="shrink-0"/>
                            <span className="hidden sm:inline">{name}</span>
                        </span>
                    </Link>
                )
            })}
        </nav>
    )
}
export default NavBar
