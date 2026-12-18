import {index, pgTable, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {individualSession} from "@/drizzle/schema/individual-session-schema";
import {station} from "@/drizzle/schema/station-schema";
import {sql} from "drizzle-orm";

export const sessionStation = pgTable("session_station", {
    id: uuid().defaultRandom().primaryKey(),
    individualSessionId: uuid("individual_session_id").references(() => individualSession.id).notNull(),
    stationId: uuid("station_id").references(() => station.id),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
    endedAt: timestamp("ended_at", { withTimezone: true }),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        index("session_station_individual_session_idx").on(t.individualSessionId),
        index("session_station_station_started_idx").on(t.stationId, t.startedAt),
        uniqueIndex("session_station_one_open_per_station_uidx").on(t.stationId).where(sql`${t.endedAt} is null`),
        uniqueIndex("session_station_one_open_per_session_uidx").on(t.individualSessionId).where(sql`${t.endedAt} IS NULL`),
    ]);