'use server'

import {getNotificationsAction} from "@/lib/dal/notifications";

export const listNotifications = async (userId: string) => {
    try {
        const notifications = await getNotificationsAction(userId)
        return notifications.sort((a, b) => b.time.getTime() - a.time.getTime())
    } catch (error) {
        throw error
    }
}