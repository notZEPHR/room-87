import React from 'react'
import {cn} from "@/lib/utils";
import SessionProgress from "@/app/(root)/_components/session-progress";
import {Button} from "@/components/ui/button";
import {ArrowUpRight} from "lucide-react";

const sessions = [
    {
        station: "Station 5",
        game: "GTA V",
        startedAt: "10:00 AM",
        timeLeft: "Time's up",
        progress: 0,
        status: "expired",
    },
    {
        station: "Station 4",
        game: "Call of Duty",
        startedAt: "10:25 AM",
        timeLeft: "05:20 left",
        progress: 10,
        status: "warning",
    },
    {
        station: "Station 3",
        game: "Mortal Kombat 1",
        startedAt: "10:50 AM",
        timeLeft: "19:45 left",
        progress: 35,
        status: "normal",
    },
    {
        station: "Station 1",
        game: "EA Sports FC 27",
        startedAt: "11:21 AM",
        timeLeft: "36:00 left",
        progress: 60,
        status: "normal",
    },
    {
        station: "Station 2",
        game: "Tekken 8",
        startedAt: "11:58 AM",
        timeLeft: "58:10 left",
        progress: 97.5,
        status: "normal",
    },
] as const;

const LiveSessionCard = () => {
    return (
        <>
            <div className="flex shrink-0 items-baseline justify-between border-b border-border px-4 py-3.5">
                <span className="text-[15px] font-medium">Live sessions</span>
                <span className="text-xs text-muted-foreground">{sessions.length} active</span>
            </div>

            <div className="relative flex min-h-0 flex-1 flex-col">
                <ul tabIndex={0} aria-label="Live sessions" className="min-h-0 flex-1 divide-y divide-border overflow-y-auto [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50 [&::-webkit-scrollbar]:hidden">
                    {sessions.map((session) => (
                        <li key={session.station} className="px-4 pb-4 pt-3.5">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-[15px] font-medium">{session.station}</span>
                                    <span className="text-xs text-muted-foreground">{session.game} · {session.startedAt}</span>
                                </div>
                                <span className={cn("text-sm font-medium tabular-nums", session.status === 'expired' && 'text-destructive', session.status === 'warning' && 'text-amber-600')}>{session.timeLeft}</span>
                            </div>
                            <SessionProgress progress={session.progress}/>
                        </li>
                    ))}
                </ul>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-card to-transparent" />
            </div>

            <div className="shrink-0 border-t border-border">
                <Button variant="ghost" className="w-full transition-colors hover:bg-muted">
                    View all sessions
                    <ArrowUpRight />
                </Button>
            </div>
        </>
    )
}
export default LiveSessionCard
