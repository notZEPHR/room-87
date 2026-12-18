'use server'

import {requirePermission} from "@/lib/permissions/server";
import {getAllPackagesAction} from "@/lib/dal/packages";

export const getAllPackages = async () => {
    await requirePermission("packages", "view")

    try {
        return await getAllPackagesAction()
    } catch (error) {
        console.error("Error fetching packages:", error)
        throw error
    }
}