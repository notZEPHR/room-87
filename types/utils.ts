export type Game = {
    id: string,
    name: string,
    genre: string,
}

export type GamePackage = {
    id: string,
    type: string,
    duration: number,
    games: Omit<Game, "genre">[] | null,
    price: number
}