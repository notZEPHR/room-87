import {db} from "@/drizzle";
import {and, eq, isNull} from "drizzle-orm";
import {station} from "@/drizzle/schema/station-schema";

type QueryStations = typeof station.$inferSelect
type MutateStations = typeof station.$inferInsert

export const getAllStationsAction = async (): Promise<QueryStations[]> => {
    return db
        .select({
            id: station.id,
            name: station.name,
            console: station.console,
            status: station.status,
            createdBy: station.createdBy,
            deletedAt: station.deletedAt,
            deletedBy: station.deletedBy,
            createdAt: station.createdAt,
            updatedAt: station.updatedAt,
        })
        .from(station)
        .where(isNull(station.deletedAt))
}

export const addStationAction = async (data: MutateStations, userId: string) => {
        const newData = {...data, createdBy: userId};
        return db
            .insert(station)
            .values(newData)
}

export const updateStationAction = async (stationId: string, data: MutateStations, userId: string) => {
        return db
            .update(station)
            .set({
                    name: data.name,
                    console: data.console,
                    status: data.status,
            })
            .where(and(eq(station.id, stationId), eq(station.createdBy, userId), isNull(station.deletedAt)))
}

export const deleteStationAction = async (stationId: string, userId: string) => {
        return db
            .update(station)
            .set({ deletedAt: new Date(), deletedBy: userId })
            .where(and(eq(station.id, stationId), eq(station.createdBy, userId), isNull(station.deletedAt)))
}