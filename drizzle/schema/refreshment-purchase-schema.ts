import {index, integer, pgTable, timestamp, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {gameSession} from "@/drizzle/schema/game-session-schema";
import {refreshment} from "@/drizzle/schema/refreshment-schema";
import { isNull } from "drizzle-orm";

export const refreshmentPurchase = pgTable("refreshment_purchase", {
    id: uuid().defaultRandom().primaryKey(),
    gameSessionId: uuid("game_session_id").references(() => gameSession.id),
    refreshmentId: uuid("refreshment_id").references(() => refreshment.id).notNull(),
    amount: integer().notNull(),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        index("refreshment_purchase_game_session_idx").on(t.gameSessionId).where(isNull(t.deletedAt)),
        index("refreshment_purchase_refreshment_idx").on(t.refreshmentId).where(isNull(t.deletedAt)),
        index("refreshment_purchase_created_at_idx").on(t.createdAt),
    ]);