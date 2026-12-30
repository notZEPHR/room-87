"use client"

import React, { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"

const DURATION = 600

const ThemeToggle = ({ className }: { className?: string }) => {
    const { setTheme, resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const buttonRef = useRef<HTMLButtonElement>(null)
    const busyRef = useRef(false)

    useEffect(() => { setMounted(true) }, [])

    if (!mounted) return <Skeleton className="size-10 rounded-full border border-border" />

    const toggle = () => {
        const button = buttonRef.current
        const root = document.documentElement
        if (!button || busyRef.current) return

        const next = resolvedTheme === "dark" ? "light" : "dark"

        const apply = () => {
            root.classList.toggle("dark", next === "dark")
            setTheme(next)
        }

        const w = window.innerWidth
        const h = window.innerHeight
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        if (reduceMotion || typeof document.startViewTransition !== "function" || w <= 0 || h <= 0) {
            apply()
            return
        }

        const rect = button.getBoundingClientRect()
        const x = rect.left + rect.width / 2
        const y = rect.top + rect.height / 2
        const maxRadius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y))

        const cx = `${(x / w) * 100}%`
        const cy = `${(y / h) * 100}%`
        const radius = `${(maxRadius / (Math.hypot(w, h) / Math.SQRT2)) * 100}%`
        const from = `circle(0% at ${cx} ${cy})`
        const to = `circle(${radius} at ${cx} ${cy})`

        busyRef.current = true
        root.dataset.themeVt = "active"
        root.style.setProperty("--theme-vt-duration", `${DURATION}ms`)
        root.style.setProperty("--theme-vt-clip-from", from)

        const cleanup = () => {
            busyRef.current = false
            delete root.dataset.themeVt
            root.style.removeProperty("--theme-vt-duration")
            root.style.removeProperty("--theme-vt-clip-from")
        }

        const transition = document.startViewTransition(() => {
            flushSync(apply)
        })

        transition.finished.finally(cleanup).catch(() => {})

        transition.ready
            .then(() => {
                root.animate(
                    { clipPath: [from, to] },
                    {
                        duration: DURATION,
                        easing: "ease-in-out",
                        fill: "forwards",
                        pseudoElement: "::view-transition-new(root)",
                    },
                )
            })
            .catch(() => {})
    }

    return (
        <Button
            ref={buttonRef}
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            className={className}
            onClick={toggle}
        >
            {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
    )
}
export default ThemeToggle