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