import {requirePermission} from "@/lib/permissions/server";
import {createPackageAction, deletePackageAction, updatePackageAction} from "@/lib/dal/packages";
import {GamePackage} from "@/types/utils";

type MutatePackage = GamePackage // Change to Form Values

export const createPackage = async (data: MutatePackage) => {
    const {userId} = await requirePermission("package", "create")

    try {
        return await createPackageAction(data, userId)
    } catch (error) {
        throw error
    }
}

export const updatePackage = async (packageId: string, data: MutatePackage) => {
    const {userId} = await requirePermission("package", "update")

    try {
        return await updatePackageAction(packageId, data, userId)
    } catch (error) {
        throw error
    }
}

export const deletePackage = async (packageId: string) => {
    const {userId} = await requirePermission("package", "delete")

    try {
        return await deletePackageAction(packageId, userId)
    } catch (error) {
        throw error
    }
}