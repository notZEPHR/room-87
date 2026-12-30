import { db } from "@/drizzle"
import { notification } from "@/drizzle/schema/notification-schema"
import { userNotification } from "@/drizzle/schema/user-notification-schema"
import {isNull, eq, and, desc} from "drizzle-orm";

export const getNotificationsAction = async (userId: string) => {
    return db
        .select({
            id: userNotification.id,
            notificationId: notification.id,
            type: notification.type,
            href: notification.href,
            message: notification.message,
            read: userNotification.read,
            time: userNotification.createdAt,
        })
        .from(userNotification)
        .innerJoin(notification, eq(userNotification.notificationId, notification.id))
        .where(
            and(
                eq(userNotification.userId, userId),
                isNull(userNotification.dismissedAt),
            )
        )
        .orderBy(desc(userNotification.createdAt))
        .limit(20)
}

export const getUnreadCountAction = async (userId: string) => {
    const rows = await db
        .select({ count: userNotification.id })
        .from(userNotification)
        .innerJoin(notification, eq(userNotification.notificationId, notification.id))
        .where(
            and(
                eq(userNotification.userId, userId),
                isNull(userNotification.dismissedAt),
                eq(userNotification.read, false),
            )
        )
    return rows.length
}

export const markNotificationReadAction = async (userId: string, userNotificationId: string) => {
    await db
        .update(userNotification)
        .set({
            read: true,
            readAt: new Date(),
        })
        .where(
            and(
                eq(userNotification.id, userNotificationId),
                eq(userNotification.userId, userId),
                eq(userNotification.read, false),
            )
        )
}

export const markAllNotificationsReadAction = async (userId: string) => {
    await db
        .update(userNotification)
        .set({
            read: true,
            readAt: new Date(),
        })
        .where(
            and(
                eq(userNotification.userId, userId),
                eq(userNotification.read, false),
            )
        )
}

export const clearNotificationsAction = async (userId: string) => {
    await db
        .update(userNotification)
        .set({ dismissedAt: new Date() })
        .where(and(
            eq(userNotification.userId, userId),
            isNull(userNotification.dismissedAt),
        ))
}

export const clearNotificationAction = async (userId: string, userNotificationId: string) => {
    await db
        .update(userNotification)
        .set({ dismissedAt: new Date() })
        .where(and(
            eq(userNotification.userId, userId),
            eq(userNotification.id, userNotificationId),
            isNull(userNotification.dismissedAt),
        ))
}