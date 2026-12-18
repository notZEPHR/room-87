import {db} from "@/drizzle";
import {isNull} from "drizzle-orm";
import {station} from "@/drizzle/schema/station-schema";

type QueryStations = typeof station.$inferSelect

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