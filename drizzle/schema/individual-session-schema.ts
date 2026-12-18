import {boolean, index, integer, pgTable, text, timestamp, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {gameSession} from "@/drizzle/schema/game-session-schema";
import {
    ageGroup,
    customerType,
    gamePackages as packages,
    paymentMethod,
    sessionStatus
} from "@/drizzle/enums";
import {isNull, sql} from "drizzle-orm";
import {gamePackage} from "@/drizzle/schema/game-package-schema";

export const individualSession = pgTable("individual_session", {
    id: uuid().defaultRandom().primaryKey(),
    gameSessionId: uuid("game_session_id").references(() => gameSession.id),
    gamePackageId: uuid("game_package_id").references(() => gamePackage.id),
    packageType: packages("package_type").notNull(),
    timeValue: integer("time_value"),
    matchValue: integer("match_value"),
    ageGroup: ageGroup("age_group").notNull(),
    customerType: customerType("customer_type").notNull(),
    totalCustomers: integer("total_customers").notNull(),
    timeConsumed: integer("time_consumed"),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    amount: integer().notNull(),
    paymentMethod: paymentMethod("payment_method").notNull(),
    status: sessionStatus().notNull(),
    additionalNotes: text("additional_notes"),
    refreshmentsPurchased: boolean("refreshments_purchased"),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        index("individual_session_game_session_idx").on(t.gameSessionId).where(isNull(t.deletedAt)),
        index("individual_session_game_package_idx").on(t.gamePackageId).where(isNull(t.deletedAt)),
        index("individual_session_created_at_idx").on(t.createdAt),
        index("individual_session_live_idx").on(t.createdAt).where(sql`${t.status} = 'active'`),
    ]);

