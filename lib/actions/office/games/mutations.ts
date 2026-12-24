'use server'

import {addGameAction, deleteGameAction, updateGameAction} from "@/lib/dal/games";
import {game} from "@/drizzle/schema/game-schema";
import {requirePermission} from "@/lib/permissions/server";

type MutateGame = typeof game.$inferInsert // Change to Form Values

export const addGame = async (gameId: string, data: MutateGame) => {
    const {userId} = await requirePermission("games", "create")

    try {
        return await addGameAction(data, userId)
    } catch (error) {
        throw error
    }
}

export const updateGame = async (gameId: string, data: MutateGame) => {
    const {userId} = await requirePermission("games", "update")

    try {
        return await updateGameAction(gameId, data, userId)
    } catch (error) {
        throw error
    }
}

export const deleteGame = async (gameId: string) => {
    const {userId} = await requirePermission("games", "delete")

    try {
        return await deleteGameAction(gameId, userId)
    } catch (error) {
        throw error
    }
}