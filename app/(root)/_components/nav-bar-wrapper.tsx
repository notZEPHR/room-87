'use client'

import React, { ReactNode } from 'react'
import Image from "next/image"
import {UserRound} from "lucide-react"
import NavBar from "@/app/(root)/_components/nav-bar"
import MobileTabBar from "@/app/(root)/_components/mobile-tab-bar"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem, DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import ThemeToggle from "@/components/theme-toggle";
import NotificationPopover from "@/components/notification-popover";
import Link from "next/link";
import SignOut from "@/app/(root)/_components/sign-out";

const iconButton =
    "size-10 cursor-pointer rounded-full border border-border bg-background text-muted-foreground " +
    "transition-colors hover:bg-muted active:scale-95"

const NavBarWrapper = ({ children }: { children: ReactNode }) => {

    return (
        <div className="min-h-screen transition-colors duration-200">
            <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3 md:px-6">
                <div className="flex items-center">
                    <Image src="/favicon.png" width={45} height={45} alt="Room 87 logo" preload />
                </div>

                <div className="hidden md:block">
                    <NavBar />
                </div>

                <div className="col-start-3 flex items-center justify-end gap-2">
                    <ThemeToggle className={iconButton}/>

                    <NotificationPopover
                        onMarkRead={(id) => console.log(id)}
                        onMarkAllRead={() => console.log("Messages marked as read")}
                        onDismiss={() => console.log("Messages dismissed")}
                        className={iconButton}
                    />

                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    aria-label="Account menu"
                                    className="flex justify-between p-0 cursor-pointer transition-colors rounded-full active:scale-98"
                                >
                                    <Avatar className="size-9">
                                        <AvatarImage src="/favicon.png" alt="Martin Mmanga" />
                                        <AvatarFallback>MM</AvatarFallback>
                                    </Avatar>
                                </Button>
                            }
                        />
                        <DropdownMenuContent className="w-40 space-y-2" align="start">
                            <div className="grid flex-1 text-left leading-tight px-3 pt-2">
                                <p className="truncate capitalize text-sm font-semibold">Martin Mmanga</p>
                                <p className="truncate text-[10px] text-muted-foreground">Owner</p>
                            </div>
                            <DropdownMenuSeparator />
                            <div>
                                <DropdownMenuItem render={<Link href="/profile" />} className="gap-2 cursor-pointer">
                                    <UserRound/>
                                    Profile
                                </DropdownMenuItem>
                                <SignOut />

                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>

            <main className="px-4 pb-[calc(4rem+env(safe-area-inset-bottom))] md:px-6 md:pb-0">
                {children}
            </main>

            <MobileTabBar />
        </div>
    )
}
export default NavBarWrapper