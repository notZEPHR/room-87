'use server'

import {requirePermission} from "@/lib/permissions/server";
import {getAllStationsAction} from "@/lib/dal/stations";

export const getAllStations = async () => {
    await requirePermission("stations", "view")

    try {
        return await getAllStationsAction()
    } catch (error) {
        console.error("Error fetching stations:", error)
        throw error
    }
}