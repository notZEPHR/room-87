'use server'

import {addRefreshmentAction, deleteRefreshmentAction, updateRefreshmentAction} from "@/lib/dal/refreshments";
import {requirePermission} from "@/lib/permissions/server";
import {refreshment} from "@/drizzle/schema/refreshment-schema";

type MutateRefreshment = typeof refreshment.$inferInsert // Change to Form Values

export const addRefreshment = async (refreshmentId: string, data: MutateRefreshment) => {
    const {userId} = await requirePermission("refreshments", "create")

    try {
        return await addRefreshmentAction(data, userId)
    } catch (error) {
        throw error
    }
}

export const updateRefreshment = async (refreshmentId: string, data: MutateRefreshment) => {
    const {userId} = await requirePermission("refreshments", "update")

    try {
        return await updateRefreshmentAction(refreshmentId, data, userId)
    } catch (error) {
        throw error
    }
}

export const deleteRefreshment = async (refreshmentId: string) => {
    const {userId} = await requirePermission("refreshments", "delete")

    try {
        return await deleteRefreshmentAction(refreshmentId, userId)
    } catch (error) {
        throw error
    }
}