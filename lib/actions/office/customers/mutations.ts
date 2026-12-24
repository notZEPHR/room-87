'use server'

import {addCustomerAction, deleteCustomerAction, updateCustomerAction} from "@/lib/dal/customers";
import {customer} from "@/drizzle/schema/customer-schema";
import {requirePermission} from "@/lib/permissions/server";

type MutateCustomer = typeof customer.$inferInsert // Change to Form Values

export const addCustomer = async (customerId: string, data: MutateCustomer) => {
    const {userId} = await requirePermission("customers", "create")

    try {
        return await addCustomerAction(data, userId)
    } catch (error) {
        throw error
    }
}

export const updateCustomer = async (customerId: string, data: MutateCustomer) => {
    const {userId} = await requirePermission("customers", "update")

    try {
        return await updateCustomerAction(customerId, data, userId)
    } catch (error) {
        throw error
    }
}

export const deleteCustomer = async (customerId: string) => {
    const {userId} = await requirePermission("customers", "delete")

    try {
        return await deleteCustomerAction(customerId, userId)
    } catch (error) {
        throw error
    }
}