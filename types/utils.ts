import {Route} from "next";
import {LucideIcon} from "lucide-react";

export type NavItem = {
    name: string;
    href: Route;
    icon: LucideIcon;
}

export type NotificationItem = {
    id: string
    type: "sessions" | "games" | "packages" | "refreshments" | "stations" | "customers" | "expenses"
    message: string
    href?: Route | string | null
    read: boolean
    time: Date | string
}

type GameType = "time" | "match"

export type Game = {
    id: string,
    name: string,
    genre: string,
}

export type GamePackage = {
    id: string,
    type: GameType,
    duration: number,
    games: Omit<Game, "genre">[] | null,
    price: number
}