import {db} from "@/drizzle";
import {and, eq, isNull} from "drizzle-orm";
import {refreshment} from "@/drizzle/schema/refreshment-schema";

type QueryRefreshment = typeof refreshment.$inferSelect
type MutateRefreshment = typeof refreshment.$inferInsert

export const getAllRefreshmentsAction = async (): Promise<QueryRefreshment[]> => {
    return db
        .select({
            id: refreshment.id,
            name: refreshment.name,
            type: refreshment.type,
            sku: refreshment.sku,
            stock: refreshment.stock,
            price: refreshment.price,
            createdBy: refreshment.createdBy,
            deletedAt: refreshment.deletedAt,
            deletedBy: refreshment.deletedBy,
            createdAt: refreshment.createdAt,
            updatedAt: refreshment.updatedAt,
        })
        .from(refreshment)
        .where(isNull(refreshment.deletedAt))
}

export const addRefreshmentAction = async (data: Omit<MutateRefreshment, "id">, userId: string)=> {
        const newData = {...data, createdBy: userId}
        return db
            .insert(refreshment)
            .values(newData)
}

export const updateRefreshmentAction = async (refreshmentId: string, data: Omit<MutateRefreshment, "id">, userId: string) => {
        return db
            .update(refreshment)
            .set(data)
            .where(
                and(
                    eq(refreshment.createdBy, userId),
                    eq(refreshment.id, refreshmentId),
                    isNull(refreshment.deletedAt)
                )
            )
}

export const deleteRefreshmentAction = async (refreshmentId: string, userId: string) => {
        return db
            .update(refreshment)
            .set({ deletedAt: new Date(), deletedBy: userId })
            .where(and(eq(refreshment.id, refreshmentId), eq(refreshment.createdBy, userId), isNull(refreshment.deletedAt)))
}