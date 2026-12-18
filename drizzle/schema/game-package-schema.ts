import {index, pgTable, primaryKey, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {game} from "@/drizzle/schema/game-schema";
import {packages} from "./package-schema";
import {isNull} from "drizzle-orm";

export const gamePackage = pgTable("game_package", {
        id: uuid().defaultRandom().primaryKey(),
        gameId: uuid("game_id").references(() => game.id).notNull(),
        packageId: uuid("package_id").references(() => packages.id).notNull(),
        createdBy: uuid("created_by").references(() => user.id).notNull(),
        deletedAt: timestamp("deleted_at", { withTimezone: true }),
        deletedBy: uuid("deleted_by").references(() => user.id),
        createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
        updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
    },
    (t) => [
        uniqueIndex("game_package_pair_uidx").on(t.gameId, t.packageId).where(isNull(t.deletedAt)),
        index("game_package_package_idx").on(t.packageId).where(isNull(t.deletedAt)),
    ]);