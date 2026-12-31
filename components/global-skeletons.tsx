'use client'

import React from "react";
import {Skeleton} from "@/components/ui/skeleton";

export const DashboardSkeleton = () => {
    return (
        <div className="grid grid-cols-1 gap-2 lg:h-[calc(100dvh-5rem)] lg:min-h-[600px] lg:grid-cols-10 lg:grid-rows-[7fr_3fr]">
            <Skeleton className="flex min-h-72 max-h-120 flex-col overflow-hidden rounded-xl border border-border bg-card lg:col-span-3 lg:max-h-none" />
            <Skeleton className="flex min-h-72 flex-col rounded-xl border border-border bg-card p-5 lg:col-span-7" />
            <Skeleton className="flex flex-col justify-between min-h-48 rounded-xl bg-card border border-border lg:col-span-5 px-4 py-3.5 gap-3" />
            <Skeleton className="flex flex-col justify-between min-h-48 rounded-xl bg-card border border-border lg:col-span-5 px-4 py-3.5 gap-3" />
        </div>
    )
}