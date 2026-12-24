'use server'

import {requirePermission} from "@/lib/permissions/server";
import {getAllExpensesAction} from "@/lib/dal/expenses";

export const getAllExpenses = async () => {
    await requirePermission("expenses", "view")

    try {
        return await getAllExpensesAction()
    } catch (error) {
        console.error("Error fetching expenses:", error)
        throw error
    }
}