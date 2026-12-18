import { db } from "@/drizzle"
import {game} from "@/drizzle/schema/game-schema";
import {isNull} from "drizzle-orm";

type QueryGame = typeof game.$inferSelect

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