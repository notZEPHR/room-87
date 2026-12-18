ALTER TABLE "refreshment" ADD COLUMN "sku" text NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "refreshment_sku_uidx" ON "refreshment" USING btree ("sku");--> statement-breakpoint
CREATE INDEX "refreshment_type_idx" ON "refreshment" USING btree ("type");--> statement-breakpoint
CREATE INDEX "refreshment_created_at_idx" ON "refreshment" USING btree ("created_at");