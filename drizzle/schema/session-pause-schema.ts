import {index, pgTable, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {individualSession} from "@/drizzle/schema/individual-session-schema";
import {pauseType} from "@/drizzle/enums";
import {sql} from "drizzle-orm";

export const sessionPause = pgTable("session_pause", {
    id: uuid().defaultRandom().primaryKey(),
    individualSessionId: uuid("individual_session_id").references(() => individualSession.id).notNull(),
    type: pauseType().notNull(),
    pausedAt: timestamp("paused_at", { withTimezone: true }).notNull(),
    resumedAt: timestamp("resumed_at", { withTimezone: true }),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        index("session_pause_individual_session_idx").on(t.individualSessionId),
        uniqueIndex("session_pause_one_open_per_session_uidx")
            .on(t.individualSessionId)
            .where(sql`${t.resumedAt} IS NULL`),
    ]);