import {ChartNoAxesCombined, CircleDollarSign, House, MonitorPc, Timer} from "lucide-react";
import {NavItem} from "@/types/utils";

export const spring = { type: "spring", stiffness: 450, damping: 38 } as const
export const navLinks: NavItem[] = [
    { name: "Dashboard", href: "/", icon: House },
    { name: "Sessions", href: "/sessions", icon: Timer },
    { name: "Office", href: "/office", icon: MonitorPc },
    { name: "Expenses", href: "/expenses", icon: CircleDollarSign },
    { name: "Analytics", href: "/analytics", icon: ChartNoAxesCombined },
]