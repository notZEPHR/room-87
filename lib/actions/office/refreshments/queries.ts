'use server'

import {requirePermission} from "@/lib/permissions/server";
import {getAllRefreshmentsAction} from "@/lib/dal/refreshments";

export const getAllRefreshments = async () => {
    await requirePermission("refreshments", "view")

    try {
        return await getAllRefreshmentsAction()
    } catch (error) {
        console.error("Error fetching refreshments:", error)
        throw error
    }
}