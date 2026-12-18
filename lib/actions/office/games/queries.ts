'use server'

import {requirePermission} from "@/lib/permissions/server";
import {getAllGamesAction} from "@/lib/dal/games";

export const getAllGames = async () => {
    await requirePermission("games", "view")

    try {
        return await getAllGamesAction()
    } catch (error) {
        console.error("Error fetching games:", error)
        throw error
    }
}