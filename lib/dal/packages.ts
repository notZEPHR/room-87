import { db } from "@/drizzle"
import {and, eq, inArray, isNull, sql} from "drizzle-orm";
import {game} from "@/drizzle/schema/game-schema";
import {GamePackage} from "@/types/utils";
import {packages} from "@/drizzle/schema/package-schema";
import {gamePackage} from "@/drizzle/schema/game-package-schema";
import {gamePackages} from "@/drizzle/enums";

type Package = GamePackage

export const getAllPackagesAction = async (): Promise<Package[]> => {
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

export const createPackageAction = async (data: GamePackage, userId: string) => {
    const gameIds = [...new Set(data.games?.map((game) => game.id))]

    return db.transaction(async (tx) => {
        const validGames = await tx
            .select({ id: game.id })
            .from(game)
            .where(and(inArray(game.id, gameIds), isNull(game.deletedAt)))

        if (validGames.length !== gameIds.length) throw new Error("One or more games are invalid");

        const [pkg] = await tx
            .insert(packages)
            .values({
                type: data.type,
                duration: data.duration,
                price: data.price,
                createdBy: userId,
            })
            .returning({ id: packages.id })

        if (!pkg) throw new Error("Error creating package")

        const [gamePkg] = await tx
            .insert(gamePackage)
            .values(gameIds.map((gameId) => ({ gameId, packageId: pkg.id, createdBy: userId })))
    })
}

export const updatePackageAction = async (packageId: string, data: Package, userId: string) => {
    const gameIds = [...new Set((data.games ?? []).map((game) => game.id))]

    return db.transaction(async (tx) => {
        const [pkg] = await tx
            .update(packages)
            .set({
                type: data.type,
                duration: data.duration,
                price: data.price,
            })
            .where(and(eq(packages.id, packageId), isNull(packages.deletedAt)))
            .returning({ id: packages.id})

        if (!pkg) throw new Error("Package not found")

        const current = await tx
            .select({ id: gamePackage.id, gameId: gamePackage.gameId })
            .from(gamePackage)
            .where(and(eq(gamePackage.packageId, packageId), isNull(gamePackage.deletedAt)))

        const wanted = new Set(gameIds);
        const existing = new Set(current.map((c) => c.gameId));

        const toRemove = current.filter((c) => !wanted.has(c.gameId)).map((c) => c.id)
        const toAdd = gameIds.filter((id) => !existing.has(id));

        if (toRemove.length) {
            await tx.update(gamePackage).set({ deletedAt: new Date(), deletedBy: userId }).where(inArray(gamePackage.id, toRemove))
        }

        if (toAdd.length) {
            await tx.insert(gamePackage).values(toAdd.map((gameId) => ({ gameId, packageId, createdBy: userId })));
        }

    })
}

export const deletePackageAction = async (packageId: string, userId: string) => {
    return db
        .update(packages)
        .set({ deletedAt: new Date(), deletedBy: userId })
        .where(and(eq(packages.id, packageId), eq(packages.createdBy, userId), isNull(packages.deletedAt)))
}