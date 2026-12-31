"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ProgressItem {
    label: string;
    value: number;
    className: string;
}

interface SegmentedProgressProps {
    items: [ProgressItem, ProgressItem];
    total?: number;
}

export function SegmentedProgress({
                                      items,
                                      total = 40,
                                  }: SegmentedProgressProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [segments, setSegments] = useState(total);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            const segmentWidth = 5;
            const gap = 3;

            const count = Math.floor(
                (width + gap) / (segmentWidth + gap)
            );

            setSegments(Math.min(total, Math.max(2, count)));
        });

        observer.observe(container);

        return () => observer.disconnect();
    }, [total]);

    const totalValue = items.reduce((sum, item) => sum + item.value, 0);

    const firstPercentage =
        totalValue > 0 ? items[0].value / totalValue : 0;

    const firstSegments = Math.round(firstPercentage * segments);

    return (
        <div
            ref={containerRef}
            className="flex h-8 w-full gap-[3px]"
            role="img"
            aria-label={items
                .map((item) => {
                    const percentage =
                        totalValue > 0
                            ? ((item.value / totalValue) * 100).toFixed(1)
                            : "0.0";

                    return `${item.label}: ${percentage}%`;
                })
                .join(". ")}
        >
            {Array.from({ length: segments }, (_, i) => {
                const item =
                    i < firstSegments ? items[0] : items[1];

                return (
                    <span
                        key={i}
                        aria-hidden
                        className={cn(
                            "min-w-0 flex-1 rounded-[3px]",
                            item.className
                        )}
                    />
                );
            })}
        </div>
    );
}