'use server'

import {requirePermission} from "@/lib/permissions/server";
import {getAllCustomersAction} from "@/lib/dal/customers";

export const getAllCustomers = async () => {
    await requirePermission("customers", "view")

    try {
        return await getAllCustomersAction()
    } catch (error) {
        console.error("Error fetching customers:", error)
        throw error
    }
}