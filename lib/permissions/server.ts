// lib/permissions/server.ts
import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { db } from "@/drizzle";
import { user } from "@/drizzle/schema/user-schema";
import { role } from "@/drizzle/schema/role-schema";
import { createClient } from "@/lib/supabase/server";
import { fullPermissions, permits, sanitizePermissions, type PermAction } from "./catalog";

export const getViewerAccess = cache(async () => {
    const supabase = await createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();
    if (!authUser) throw new Error("Unauthorized");

    const [row] = await db
        .select({ id: user.id, firstName: user.firstName, lastName: user.lastName, slug: user.role, permissions: role.permissions })
        .from(user)
        .innerJoin(role, eq(role.slug, user.role))
        .where(eq(user.id, authUser.id))
        .limit(1);
    if (!row) throw new Error("Unauthorized");

    const isOwner = row.slug === "owner";
    return {
        userId: row.id,
        userName: `${row.firstName} ${row.lastName}`.trim(),
        slug: row.slug,
        isOwner,
        permissions: isOwner ? fullPermissions() : sanitizePermissions(row.permissions),
    };
});

export const requirePermission = async (resource: string, action: PermAction) => {
    const a = await getViewerAccess();
    if (!a.isOwner && !permits(a.permissions, resource, action)) throw new Error("Unauthorized");
    return { userId: a.userId, userName: a.userName };
};

export const requireOwner = async () => {
    const a = await getViewerAccess();
    if (!a.isOwner) throw new Error("Unauthorized");
    return { userId: a.userId, userName: a.userName };
};