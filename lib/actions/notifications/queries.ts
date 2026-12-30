'use server'

import {getNotificationsAction} from "@/lib/dal/notifications";
import {NotificationItem} from "@/types/utils";
import {getViewerAccess} from "@/lib/permissions/server";

export const listNotifications = async (): Promise<NotificationItem[]> => {
    const { userId } = await getViewerAccess()

    try {
        const notifications = await getNotificationsAction(userId)
        return notifications.sort((a, b) => b.time.getTime() - a.time.getTime())
    } catch (error) {
        throw error
    }
}