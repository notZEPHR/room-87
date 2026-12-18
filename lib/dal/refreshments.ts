import {db} from "@/drizzle";
import {isNull} from "drizzle-orm";
import {refreshment} from "@/drizzle/schema/refreshment-schema";

type QueryRefreshment = typeof refreshment.$inferSelect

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