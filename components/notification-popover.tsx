'use client'

import React, {useState} from 'react'
import {
    Bell, BellOff, CheckCheck, LucideIcon, Timer, X, Gamepad2, Layers, CupSoda, Monitor, Users, CircleDollarSign,
    Broom
} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {cn, formatTimeAgo} from "@/lib/utils";
import {NotificationItem} from "@/types/utils";
import Link from "next/link";
import {listNotifications} from "@/lib/actions/notifications/queries";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAuth} from "@/lib/context/auth-context";
import {Route} from "next";
import {
    clearNotification,
    clearNotifications,
    markAllNotificationsAsRead,
    markNotificationAsRead
} from "@/lib/actions/notifications/mutations";
import {useRouter} from "next/navigation";
import {Skeleton} from "@/components/ui/skeleton";

const typeMeta: Record<NotificationItem["type"], { icon: LucideIcon; tint: string }> = {
    sessions:     { icon: Timer,            tint: "bg-primary/15 text-primary" },
    stations:     { icon: Monitor,          tint: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
    refreshments: { icon: CupSoda,          tint: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
    customers:    { icon: Users,            tint: "bg-teal-500/15 text-teal-600 dark:text-teal-400" },
    packages:     { icon: Layers,           tint: "bg-sky-500/15 text-sky-600 dark:text-sky-400" },
    games:        { icon: Gamepad2,         tint: "bg-violet-500/15 text-violet-600 dark:text-violet-400" },
    expenses:     { icon: CircleDollarSign, tint: "bg-secondary/15 text-secondary" },
}

type Props = {
    onMarkRead: (id: string) => void,
    onMarkAllRead?: () => void
    onDismiss?: (id: string) => void
    className?: string
}

const NotificationPopover = ({ onDismiss, className }: Props) => {
    const { push } = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const { user } = useAuth()
    const userId = user?.id

    const queryKey = ["notifications"]
    const { data: notifications = [], isLoading: loadingNotifications } = useQuery({
        queryKey,
        queryFn: () => listNotifications(),
        enabled: !!userId,
        staleTime: 5 * 60 * 1000
    })

    const unread = notifications.filter((n) => !n.read).length

    const queryClient = useQueryClient()
    const { mutate: markAsRead } = useMutation({
        mutationKey: ["mark-as-read"],
        mutationFn: (id: string) => markNotificationAsRead(id),
        onMutate: async (id: string) => {
            await queryClient.cancelQueries({ queryKey })
            const previous = queryClient.getQueryData<NotificationItem[]>(queryKey)
            queryClient.setQueryData<NotificationItem[]>(queryKey, (old) =>
                (old ?? []).map((n) => (n.id === id ? { ...n, read: true } : n))
            )
            return { previous }
        },
        onError: (_error, _id, context) => {
            if (context?.previous) queryClient.setQueryData(queryKey, context.previous)
        },
        onSettled: () => { queryClient.invalidateQueries({ queryKey })}
    })

    const { mutate: markAllAsRead } = useMutation({
        mutationKey: ["mark-all-as-read"],
        mutationFn: () => markAllNotificationsAsRead(),
        onMutate: async () => {
            await queryClient.cancelQueries({ queryKey })
            const previous = queryClient.getQueryData<NotificationItem[]>(queryKey)
            queryClient.setQueryData<NotificationItem[]>(queryKey, (old) =>
                (old ?? []).map((n) => ({ ...n, read: true }))
            )
            return { previous }
        },
        onError: (_error, _vars, context) => {
            if (context?.previous) queryClient.setQueryData(queryKey, context.previous)
        },
        onSettled: () => { queryClient.invalidateQueries({ queryKey })}
    })

    const { mutate: clearAllNotifications } = useMutation({
        mutationKey: ["clear-all-notifications"],
        mutationFn: () => clearNotifications(),
        onMutate: async () => {
            await queryClient.cancelQueries({ queryKey })
            const previous = queryClient.getQueryData<NotificationItem[]>(queryKey)
            queryClient.setQueryData<NotificationItem[]>(queryKey, [])
            return { previous }
        },
        onError: (_error, _vars, context) => {
            if (context?.previous) queryClient.setQueryData(queryKey, context.previous)
        },
        onSettled: () => { queryClient.invalidateQueries({ queryKey })}
    })

    const { mutate: dismissNotification } = useMutation({
        mutationKey: ["clear-notifications"],
        mutationFn: (id: string) => clearNotification(id),
        onMutate: async (id: string) => {
            await queryClient.cancelQueries({ queryKey })
            const previous = queryClient.getQueryData<NotificationItem[]>(queryKey)
            queryClient.setQueryData<NotificationItem[]>(queryKey, (old) =>
                (old ?? []).filter((n) => (n.id !== id))
            )
            return { previous }
        },
        onError: (_error, _vars, context) => {
            if (context?.previous) queryClient.setQueryData(queryKey, context.previous)
        },
        onSettled: () => { queryClient.invalidateQueries({ queryKey })}
    })

    const onNotificationClick = (item: NotificationItem) => {
        if (!item.read) markAsRead(item.id)
        setOpen(false)
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                render={
                    loadingNotifications ? (
                        <Skeleton className="size-10 rounded-full border border-border" />
                        ) : (
                        <Button variant="ghost" size="icon" aria-label="Notifications" className={`relative ${className}`}>
                            <Bell size={18} />
                            {unread > 0 && <span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-primary ring-2 ring-background animate-pulse" />}
                        </Button>

                    )
                }
            />
            <PopoverContent align="end" className="w-[26rem] max-w-[calc(100vw-2rem)] gap-0 overflow-hidden p-0">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                    <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold">Notifications</h3>
                        {unread > 0 && (
                            <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold leading-none text-primary-foreground">
                                {unread} new
                            </span>
                        )}
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        disabled={unread === 0}
                        onClick={() => markAllAsRead}
                        className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                        <CheckCheck size={14} />
                        Mark all read
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        disabled={unread === 0}
                        onClick={() => clearAllNotifications}
                        className="h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                        <Broom size={14} />
                        Clear all
                    </Button>
                </div>
                {loadingNotifications ? (
                    <div className="divide-y divide-border">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div key={i} className="px-4 py-3 flex gap-3">
                                <div className="w-8 h-8 rounded-lg bg-muted animate-pulse shrink-0 mt-0.5" />
                                <div className="flex-1 min-w-0 space-y-2">
                                    <div className="h-3 w-full bg-muted rounded animate-pulse" />
                                    <div className="h-2.5 w-16 bg-muted rounded animate-pulse" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : notifications.length === 0 ? (
                    <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                            <BellOff size={20} />
                        </div>
                        <p className="text-sm font-medium">You&apos;re all caught up</p>
                        <p className="text-xs text-muted-foreground">New activity will show up here.</p>
                    </div>
                ) : (
                    <div className="relative">
                        <ul className="max-h-[420px] divide-y divide-border overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {notifications.map((n) => {
                                const { icon: Icon, tint } = typeMeta[n.type]

                                const body = (
                                    <>
                                    <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", tint)}>
                                        <Icon size={16} />
                                    </span>
                                        <span className="min-w-0 flex-1 pr-6">
                                        <span className={cn("block text-sm leading-snug", n.read ? "text-muted-foreground" : "font-medium text-foreground")}>
                                            {n.message}
                                        </span>
                                        <span className="mt-1 block text-xs text-muted-foreground">{formatTimeAgo(n.time)}</span>
                                    </span>
                                    </>
                                )

                                const rowClass = cn(
                                    "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/60",
                                    !n.read && "bg-primary/5",
                                )

                                return (
                                    <li key={n.id} className="group relative">
                                        <Link href={n.href as Route} onClick={() => onNotificationClick(n)} className={rowClass}>
                                            {body}
                                        </Link>
                                        {/*{n.href ? (*/}
                                        {/*    <Link href={n.href as Route} onClick={() => onNotificationClick(n)} className={rowClass}>*/}
                                        {/*        {body}*/}
                                        {/*    </Link>*/}
                                        {/*) : (*/}
                                        {/*    <button type="button" onClick={() => !n.read && onMarkRead?.(n.id)} className={rowClass}>*/}
                                        {/*        {body}*/}
                                        {/*    </button>*/}
                                        {/*)}*/}

                                        {!n.read && (
                                            <span className="pointer-events-none absolute right-4 top-4 size-2 rounded-full bg-primary group-hover:opacity-0" />
                                        )}

                                        <button
                                            type="button"
                                            aria-label="Dismiss notification"
                                            onClick={() => dismissNotification(n.id)}
                                            className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-background hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100 cursor-pointer"
                                        >
                                            <X size={14} />
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-popover to-transparent" />
                    </div>
                )}
            </PopoverContent>
        </Popover>
    )
}
export default NotificationPopover
