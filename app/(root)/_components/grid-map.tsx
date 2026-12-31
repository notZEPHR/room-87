'use client'

import React, {useState} from 'react'
import {cn, formatGridHour} from "@/lib/utils";

const OPEN_HOUR = 11
const CLOSE_HOUR = 23

const hourSlots = Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i)

type Cell = [sessions: number, minutes: number]

type Station = { id: string; name: string; usage: Record<number, Cell>}

const stations: Station[] = [
    { id: "1", name: "Station 1", usage: { 12: [1, 40], 13: [1, 60], 14: [1, 60], 15: [2, 50], 16: [1, 60], 17: [1, 60], 18: [1, 60], 19: [1, 55], 20: [1, 60], 21: [1, 60], 22: [1, 40] } },
    { id: "2", name: "Station 2", usage: { 11: [1, 30], 12: [1, 45], 13: [1, 60], 14: [1, 60], 15: [1, 45], 16: [2, 60], 17: [1, 60], 18: [1, 60], 19: [1, 60], 21: [1, 60], 22: [1, 60], 23: [1, 30] } },
    { id: "3", name: "Station 3", usage: { 12: [1, 20], 13: [1, 40], 14: [1, 60], 15: [1, 50], 16: [1, 60], 17: [1, 60], 18: [1, 60], 19: [1, 50], 20: [1, 60] } },
    { id: "4", name: "Station 4", usage: { 13: [1, 30], 14: [1, 45], 15: [1, 40], 16: [1, 60], 17: [1, 60], 18: [1, 60], 19: [1, 45], 22: [1, 60], 23: [1, 50] } },
    { id: "5", name: "Station 5", usage: { 11: [1, 25], 12: [1, 30], 13: [1, 45], 14: [1, 35], 15: [1, 40], 16: [1, 50], 17: [1, 60], 18: [1, 60], 19: [1, 55], 20: [1, 60], 21: [1, 45] } },
    { id: "6", name: "Station 6", usage: { 14: [1, 25], 15: [1, 20], 16: [1, 45], 17: [1, 50], 18: [1, 60], 19: [1, 30], 21: [1, 20] } },
]

const GridMap = () => {
    const [active, setActive] = useState<{ row: number; col: number } | null>(null)
    const activeStation = active ? stations[active.row] : undefined
    const activeCell = activeStation && active ? (activeStation.usage[hourSlots[active.col]] ?? null) : null

    return (
        <>
            <div className="flex shrink-0 flex-wrap items-start justify-between gap-3">
                <div>
                    <h3 className="text-[15px] font-medium">Station activity</h3>
                    <p className="text-xs text-muted-foreground">When each station was used · today</p>
                </div>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                        <span className="heat-idle size-3.5 rounded" /> Idle
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="heat-used size-3.5 rounded" /> Used
                    </span>
                </div>
            </div>

            {stations.length === 0 ? (
                <div className="mt-5 flex flex-1 items-center justify-center text-sm text-muted-foreground">
                    No stations yet
                </div>
            ) : (
                <div className="pt-5 min-h-0 flex-1 overflow-auto">
                    <div
                        className="grid min-h-full gap-1.5"
                        style={{
                            gridTemplateColumns: `4.5rem repeat(${hourSlots.length}, minmax(0, 1fr))`,
                            gridTemplateRows: `repeat(${stations.length}, minmax(2rem, 1fr)) auto`,
                            minWidth: `calc(4.5rem + ${hourSlots.length} * 2.25rem)`,
                        }}
                    >
                        {stations.map((station, row) => (
                            <React.Fragment key={station.id}>
                                <span className="flex items-center text-xs text-muted-foreground">{station.name}</span>

                                {hourSlots.map((hour, col) => {
                                    const cell = station.usage[hour] ?? null
                                    const selected = active?.row === row && active.col === col
                                    return (
                                        <button
                                            key={hour}
                                            type="button"
                                            aria-label={`${station.name}, ${formatGridHour(hour).full}, ${cell ? `used for ${cell[1]} minutes` : "not used"}`}
                                            onMouseEnter={() => setActive({ row, col })}
                                            onFocus={() => setActive({ row, col })}
                                            onClick={() => setActive({ row, col })}
                                            className={cn(
                                                "cursor-pointer rounded-lg outline-2 outline-offset-1 outline-transparent transition-[outline-color] duration-150",
                                                "hover:outline-foreground focus-visible:outline-foreground",
                                                selected && "outline-foreground",
                                                cell ? "heat-used" : "heat-idle",
                                            )}
                                        />
                                    )
                                })}
                            </React.Fragment>
                        ))}

                        <span />
                        {hourSlots.map((hour) => {
                            const { num, period, full } = formatGridHour(hour)
                            return (
                                <span
                                    key={hour}
                                    title={full}
                                    className="mt-1 flex flex-col items-center text-xs leading-tight text-muted-foreground"
                                >
                                    <span>{num}</span>
                                        <span className="text-[10px] opacity-70">{period}</span>
                                    </span>
                            )
                        })}
                    </div>
                </div>
            )}

            <p aria-live="polite" className="mt-3 min-h-5 shrink-0 text-[13px] text-muted-foreground">
                {active && activeStation ? (
                    <>
                        <span className="font-medium text-foreground">{activeStation.name}</span>
                        {" · "}
                        {formatGridHour(hourSlots[active.col]).full} to {formatGridHour(hourSlots[active.col] + 1).full}
                        {" · "}
                        {activeCell ? (
                            <>
                                used for <span className="font-medium text-foreground">{activeCell[1]} min</span>
                                {" across "}
                                {activeCell[0]} {activeCell[0] === 1 ? "session" : "sessions"}
                            </>
                        ) : (
                            "not used"
                        )}
                    </>
                ) : (
                    "Hover or tap a cell for details"
                )}
            </p>
        </>
    )
}
export default GridMap
