'use client'

import React, {useEffect, useRef, useState} from 'react'

interface SessionProgressProps {
    progress: number;
    total?: number;
}

const SessionProgress = ({ progress, total = 40 }: SessionProgressProps) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [segments, setSegments] = useState(total)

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

            setSegments(Math.min(total, Math.max(8, count)));
        });

        observer.observe(container);

        return () => observer.disconnect();
    }, [total])

    const normalizedProgress = Math.min(100, Math.max(0, progress));
    const filled = Math.round((normalizedProgress / 100) * segments);
    return (
        <div
            ref={containerRef}
            className="mt-3 flex h-8 w-full gap-[3px]"
        >
            {Array.from({ length: segments }, (_, i) => (
                <span
                    key={i}
                    aria-hidden
                    className="min-w-0 flex-1 rounded-[3px]"
                    style={
                        i < filled
                            ? {
                                background: `color-mix(in oklab, var(--chart-3) ${
                                    segments > 1
                                        ? (i / (segments - 1)) * 100
                                        : 0
                                }%, var(--secondary))`,
                            }
                            : {
                                background: "var(--foreground)",
                                opacity: 0.1,
                            }
                    }
                />
            ))}
        </div>
    )
}
export default SessionProgress
