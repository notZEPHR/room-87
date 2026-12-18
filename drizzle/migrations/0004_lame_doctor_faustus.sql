DROP INDEX "package_game_package_idx";--> statement-breakpoint
DROP INDEX "game_idx";--> statement-breakpoint
DROP INDEX "game_package_uidx";--> statement-breakpoint
DROP INDEX "customer_phone_uidx";--> statement-breakpoint
DROP INDEX "expense_date_idx";--> statement-breakpoint
DROP INDEX "game_name_uidx";--> statement-breakpoint
DROP INDEX "game_session_customer_idx";--> statement-breakpoint
DROP INDEX "game_session_started_at_idx";--> statement-breakpoint
DROP INDEX "individual_session_game_session_idx";--> statement-breakpoint
DROP INDEX "refreshment_name_uidx";--> statement-breakpoint
DROP INDEX "refreshment_sku_uidx";--> statement-breakpoint
DROP INDEX "refreshment_type_idx";--> statement-breakpoint
DROP INDEX "refreshment_purchase_game_session_idx";--> statement-breakpoint
DROP INDEX "refreshment_purchase_refreshment_idx";--> statement-breakpoint
DROP INDEX "session_pause_one_open_per_session_uidx";--> statement-breakpoint
DROP INDEX "station_name_uidx";--> statement-breakpoint
ALTER TABLE "customer" ADD COLUMN "age_group" "age_group" NOT NULL;--> statement-breakpoint
CREATE INDEX "customer_created_at_idx" ON "customer" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "game_package_pair_uidx" ON "game_package" USING btree ("game_id","package_id") WHERE "game_package"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "game_package_package_idx" ON "game_package" USING btree ("package_id") WHERE "game_package"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "individual_session_game_package_idx" ON "individual_session" USING btree ("game_package_id") WHERE "individual_session"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "game_package_idx" ON "packages" USING btree ("type");--> statement-breakpoint
CREATE UNIQUE INDEX "role_slug_uidx" ON "role" USING btree ("slug") WHERE "role"."deleted_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "session_station_one_open_per_session_uidx" ON "session_station" USING btree ("individual_session_id") WHERE "session_station"."ended_at" IS NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "customer_phone_uidx" ON "customer" USING btree ("phone") WHERE "customer"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "expense_date_idx" ON "expense" USING btree ("type","date") WHERE "expense"."deleted_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "game_name_uidx" ON "game" USING btree ("name") WHERE "game"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "game_session_customer_idx" ON "game_session" USING btree ("customer_id") WHERE "game_session"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "game_session_started_at_idx" ON "game_session" USING btree ("started_at") WHERE "game_session"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "individual_session_game_session_idx" ON "individual_session" USING btree ("game_session_id") WHERE "individual_session"."deleted_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "refreshment_name_uidx" ON "refreshment" USING btree ("name") WHERE "refreshment"."deleted_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "refreshment_sku_uidx" ON "refreshment" USING btree ("sku") WHERE "refreshment"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "refreshment_type_idx" ON "refreshment" USING btree ("type") WHERE "refreshment"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "refreshment_purchase_game_session_idx" ON "refreshment_purchase" USING btree ("game_session_id") WHERE "refreshment_purchase"."deleted_at" is null;--> statement-breakpoint
CREATE INDEX "refreshment_purchase_refreshment_idx" ON "refreshment_purchase" USING btree ("refreshment_id") WHERE "refreshment_purchase"."deleted_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "session_pause_one_open_per_session_uidx" ON "session_pause" USING btree ("individual_session_id") WHERE "session_pause"."resumed_at" IS NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "station_name_uidx" ON "station" USING btree ("name") WHERE "station"."deleted_at" is null;