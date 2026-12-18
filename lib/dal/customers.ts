import {db} from "@/drizzle";
import {isNull} from "drizzle-orm";
import {customer} from "@/drizzle/schema/customer-schema";

type QueryCustomers = typeof customer.$inferSelect

export const getAllCustomersAction = async (): Promise<QueryCustomers[]> => {
    return db
        .select({
            id: customer.id,
            name: customer.name,
            phone: customer.phone,
            visits: customer.visits,
            ageGroup: customer.ageGroup,
            createdBy: customer.createdBy,
            deletedAt: customer.deletedAt,
            deletedBy: customer.deletedBy,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        })
        .from(customer)
        .where(isNull(customer.deletedAt))
}