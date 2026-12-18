ALTER TABLE "packages" RENAME COLUMN "package" TO "type";--> statement-breakpoint
DROP INDEX "game_package_uidx";--> statement-breakpoint
CREATE INDEX "game_package_uidx" ON "packages" USING btree ("type");