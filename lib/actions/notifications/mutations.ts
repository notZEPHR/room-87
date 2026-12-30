'use server'

import {
    clearNotificationAction,
    clearNotificationsAction,
    markAllNotificationsReadAction,
    markNotificationReadAction
} from "@/lib/dal/notifications";
import {getViewerAccess} from "@/lib/permissions/server";

export const markNotificationAsRead = async (id: string) => {
    const { userId } = await getViewerAccess()
    try {
        return await markNotificationReadAction(userId, id)
    } catch (error) {
        throw error
    }
}

export const markAllNotificationsAsRead = async () => {
    const { userId } = await getViewerAccess()
    try {
        return await markAllNotificationsReadAction(userId)
    } catch (error) {
        throw error
    }
}

export const clearNotifications = async () => {
    const { userId } = await getViewerAccess()
    try {
        return await clearNotificationsAction(userId)
    } catch (error) {
        throw error
    }
}

export const clearNotification = async (id: string) => {
    const { userId } = await getViewerAccess()
    try {
        return await clearNotificationAction(userId, id)
    } catch (error) {
        throw error
    }
}