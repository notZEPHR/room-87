'use server'

import {getViewerAccess} from "@/lib/permissions/server";
import type {RolePermissions} from "@/lib/permissions/catalog";

export type MyPermissions = {
    isOwner: boolean
    slug: string
    permissions: RolePermissions
}

export const getMyPermissions = async (): Promise<MyPermissions> => {
    const {isOwner, slug, permissions} = await getViewerAccess()
    return {isOwner, slug, permissions}
}