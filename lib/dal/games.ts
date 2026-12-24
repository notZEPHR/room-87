import { db } from "@/drizzle"
import {game} from "@/drizzle/schema/game-schema";
import {and, eq, isNull} from "drizzle-orm";

type QueryGame = typeof game.$inferSelect
type MutateGame = typeof game.$inferInsert

export const getAllGamesAction = async (): Promise<QueryGame[]> => {
    return db
        .select({
            id: game.id,
            name: game.name,
            genre: game.genre,
            createdBy: game.createdBy,
            deletedAt: game.deletedAt,
            deletedBy: game.deletedBy,
            createdAt: game.createdAt,
            updatedAt: game.updatedAt,
        })
        .from(game)
        .where(isNull(game.deletedAt),)
}

export const addGameAction = async (data: Omit<MutateGame, "id">, userId: string) => {
    const newData = {...data, createdBy: userId}
    return db
        .insert(game)
        .values(newData)
}

export const updateGameAction = async (gameId: string, data: Omit<MutateGame, "id">, userId: string) => {
    return db
        .update(game)
        .set(data)
        .where(
            and(
                eq(game.id, gameId),
                eq(game.createdBy, userId)
            )
        )
}

export const deleteGameAction = async (gameId: string, userId: string) => {
    return db
        .update(game)
        .set({deletedAt: new Date(), deletedBy: userId})
        .where(and(eq(game.id, gameId), eq(game.createdBy, userId), isNull(game.deletedAt)))
}