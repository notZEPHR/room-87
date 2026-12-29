import {Route} from "next";
import {LucideIcon} from "lucide-react";

export type NavItem = {
    name: string;
    href: Route;
    icon: LucideIcon;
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