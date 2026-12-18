ALTER TABLE "game_package" RENAME COLUMN "game_package_id" TO "package_id";--> statement-breakpoint
ALTER TABLE "game_package" DROP CONSTRAINT "game_package_game_package_id_packages_id_fk";
--> statement-breakpoint
DROP INDEX "game_package_game_package_idx";--> statement-breakpoint
DROP INDEX "game_package_game_idx";--> statement-breakpoint
ALTER TABLE "game_package" ADD CONSTRAINT "game_package_package_id_packages_id_fk" FOREIGN KEY ("package_id") REFERENCES "public"."packages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "package_game_package_idx" ON "game_package" USING btree ("game_id","package_id");--> statement-breakpoint
CREATE INDEX "game_idx" ON "game_package" USING btree ("game_id");