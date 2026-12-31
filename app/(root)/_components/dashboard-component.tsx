'use client'

import React from 'react'
import GridMap from "@/app/(root)/_components/grid-map";
import ProgressCard from "@/app/(root)/_components/progress-card";
import LiveSessionCard from "@/app/(root)/_components/live-session-card";

const DashboardComponent = () => {
    return (
        <main className="grid grid-cols-1 gap-2 lg:h-[calc(100dvh-5rem)] lg:min-h-[600px] lg:grid-cols-10 lg:grid-rows-[7fr_3fr]">
            <div className="flex min-h-72 max-h-120 flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-3 lg:max-h-none">
                <LiveSessionCard/>
            </div>
            <div className="flex min-h-72 flex-col rounded-xl border border-border bg-card p-5 lg:col-span-7">
                <GridMap/>
            </div>
            <div className="flex flex-col justify-between min-h-48 rounded-xl bg-card border border-border lg:col-span-5 px-4 py-3.5 gap-3">
                <ProgressCard
                    title="Revenue"
                    subtext="Gaming and refreshment purchase"
                    amount={143000}
                    description="Total revenue today"
                    values={[{ label: "gaming", value: 90000, className: "bg-secondary" }, { label: "refreshments", value: 53000, className: "bg-chart-3" }]}
                />
            </div>
            <div className="flex flex-col justify-between min-h-48 rounded-xl bg-card border border-border lg:col-span-5 px-4 py-3.5 gap-3">
                <ProgressCard
                    title="Payment methods"
                    subtext="How customers paid today"
                    values={[{ label: "cash", value: 138000, className: "bg-secondary" }, { label: "mobile", value: 5000, className: "bg-chart-3" }]}
                />
            </div>
        </main>
    )
}
export default DashboardComponent
