'use server'

import {addStationAction, deleteStationAction, updateStationAction} from "@/lib/dal/stations";
import {station} from "@/drizzle/schema/station-schema";
import {requirePermission} from "@/lib/permissions/server";

type MutateStation = typeof station.$inferInsert // Change to Form Values

export const addStation = async (stationId: string, data: MutateStation) => {
    const {userId} = await requirePermission("stations", "create")

    try {
        return await addStationAction(data, userId)
    } catch (error) {
        throw error
    }
}

export const updateStation = async (stationId: string, data: MutateStation) => {
    const {userId} = await requirePermission("stations", "update")

    try {
        return await updateStationAction(stationId, data, userId)
    } catch (error) {
        throw error
    }
}

export const deleteStation = async (stationId: string) => {
    const {userId} = await requirePermission("stations", "delete")

    try {
        return await deleteStationAction(stationId, userId)
    } catch (error) {
        throw error
    }
}