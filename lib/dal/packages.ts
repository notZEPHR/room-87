import { db } from "@/drizzle"
import {and, eq, isNull, sql} from "drizzle-orm";
import {game} from "@/drizzle/schema/game-schema";
import {GamePackage} from "@/types/utils";
import {packages} from "@/drizzle/schema/package-schema";
import {gamePackage} from "@/drizzle/schema/game-package-schema";

type QueryPackage = GamePackage

export const getAllPackagesAction = async (): Promise<QueryPackage[]> => {
    return db
        .select({
            id: packages.id,
            type: packages.type,
            duration: packages.duration,
            price: packages.price,
            games: sql<{ id: string; name: string }[]>`
            coalesce(
              json_agg(json_build_object('id', ${game.id}, 'name', ${game.name}) order by ${game.name})
                filter (where ${game.id} is not null),
              '[]'::json
            )`,
        })
        .from(packages)
        .leftJoin(gamePackage, eq(gamePackage.packageId, packages.id))
        .leftJoin(game, and(eq(game.id, gamePackage.gameId), isNull(game.deletedAt)))
        .where(isNull(packages.deletedAt))
        .groupBy(packages.id)
}