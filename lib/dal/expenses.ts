import {expense} from "@/drizzle/schema/expense-schema";
import {db} from "@/drizzle";
import {and, eq, isNull} from "drizzle-orm";

type QueryExpense = typeof expense.$inferSelect
type MutateExpense = typeof expense.$inferInsert

export const getAllExpensesAction = async (): Promise<QueryExpense[]> => {
    return await db
        .select({
            id: expense.id,
            type: expense.type,
            date: expense.date,
            receiver: expense.receiver,
            amount: expense.amount,
            description: expense.description,
            createdBy: expense.createdBy,
            deletedAt: expense.deletedAt,
            deletedBy: expense.deletedBy,
            createdAt: expense.createdAt,
            updatedAt: expense.updatedAt,
        })
        .from(expense)
        .where(isNull(expense.deletedAt))
}

export const createExpenseAction = async (data: Omit<MutateExpense, "id">, userId: string) => {
    const newData = {...data, createdBy: userId}
    return await db
        .insert(expense)
        .values(newData)
}

export const updateExpenseAction = async (expenseId: string, data: Omit<MutateExpense, "id">, userId: string) => {
    return await db
        .update(expense)
        .set(data)
        .where(and(eq(expense.createdBy, userId), isNull(expense.deletedAt)))
}

export const deleteExpenseAction = async (expenseId: string, userId: string) => {
    return await db
        .update(expense)
        .set({ deletedAt: new Date(), deletedBy: userId })
        .where(and(eq(expense.id, expenseId), eq(expense.createdBy, userId), isNull(expense.deletedAt)))
}