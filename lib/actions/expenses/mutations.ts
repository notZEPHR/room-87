'use server'

import {createExpenseAction, deleteExpenseAction, updateExpenseAction} from "@/lib/dal/expenses";
import {expense} from "@/drizzle/schema/expense-schema";
import {requirePermission} from "@/lib/permissions/server";

type MutateExpense = typeof expense.$inferInsert // Change to Form Values

export const addExpense = async (expenseId: string, data: MutateExpense) => {
    const {userId} = await requirePermission("expenses", "create")

    try {
        return await createExpenseAction(data, userId)
    } catch (error) {
        throw error
    }
}

export const updateExpense = async (expenseId: string, data: MutateExpense) => {
    const {userId} = await requirePermission("expenses", "update")

    try {
        return await updateExpenseAction(expenseId, data, userId)
    } catch (error) {
        throw error
    }
}

export const deleteExpense = async (expenseId: string) => {
    const {userId} = await requirePermission("expenses", "delete")

    try {
        return await deleteExpenseAction(expenseId, userId)
    } catch (error) {
        throw error
    }
}