import {db} from "@/drizzle";
import {and, eq, isNull} from "drizzle-orm";
import {customer} from "@/drizzle/schema/customer-schema";

type QueryCustomers = typeof customer.$inferSelect
type MutateCustomers = typeof customer.$inferInsert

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

export const addCustomerAction = async (data: Omit<MutateCustomers, "id">, userId: string) => {
        const newData = {...data, createdBy: userId}
        return db
            .insert(customer)
            .values(newData)
}

export const updateCustomerAction = async (customerId: string, data: Omit<MutateCustomers, "id">, userId: string) => {
        return db
            .update(customer)
            .set({
                    name: data.name,
                    phone: data.phone,
                    visits: data.visits,
                    ageGroup: data.ageGroup,
            })
            .where(and(eq(customer.id, customerId), eq(customer.createdBy, userId), isNull(customer.deletedAt)))
}

export const deleteCustomerAction = async (customerId: string, userId: string) => {
        return db
            .update(customer)
            .set({ deletedAt: new Date(), deletedBy: userId })
            .where(and(eq(customer.id, customerId), eq(customer.createdBy, userId), isNull(customer.deletedAt)))
}