import {
    clearNotificationsAction,
    markAllNotificationsReadAction,
    markNotificationReadAction
} from "@/lib/dal/notifications";

export const markNotificationAsRead = async (id: string, userId: string) => {
    try {
        return await markNotificationReadAction(userId, id)
    } catch (error) {
        throw error
    }
}

export const markAllNotificationsAsRead = async (userId: string) => {
    try {
        return await markAllNotificationsReadAction(userId)
    } catch (error) {
        throw error
    }
}

export const clearNotifications = async (userId: string) => {
    try {
        return await clearNotificationsAction(userId)
    } catch (error) {
        throw error
    }
}