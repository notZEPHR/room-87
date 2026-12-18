CREATE TYPE "public"."age_group" AS ENUM('kid', 'teen', 'adult');--> statement-breakpoint
CREATE TYPE "public"."consoles" AS ENUM('ps5', 'ps5 slim', 'ps5 pro');--> statement-breakpoint
CREATE TYPE "public"."customer_type" AS ENUM('new', 'returning');--> statement-breakpoint
CREATE TYPE "public"."expense_type" AS ENUM('expense', 'salary');--> statement-breakpoint
CREATE TYPE "public"."game_packages" AS ENUM('time', 'match');--> statement-breakpoint
CREATE TYPE "public"."genres" AS ENUM('action', 'racing', 'sports', 'fighting', 'adventure', 'shooter', 'open-world', 'role-playing', 'simulation', 'strategy', 'horror');--> statement-breakpoint
CREATE TYPE "public"."pause_type" AS ENUM('pause', 'interruption');--> statement-breakpoint
CREATE TYPE "public"."payment_method" AS ENUM('cash', 'bank', 'mobile');--> statement-breakpoint
CREATE TYPE "public"."refreshment_type" AS ENUM('soda', 'water', 'snack');--> statement-breakpoint
CREATE TYPE "public"."roles" AS ENUM('owner', 'manager');--> statement-breakpoint
CREATE TYPE "public"."session_status" AS ENUM('active', 'completed', 'halted', 'expired');--> statement-breakpoint
CREATE TABLE "customer" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "expense" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"type" "expense_type" NOT NULL,
	"date" date NOT NULL,
	"receiver" text,
	"amount" integer NOT NULL,
	"description" text,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "game" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"genre" "genres" NOT NULL,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "game_package" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"game_id" uuid NOT NULL,
	"game_package_id" uuid NOT NULL,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "game_session" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_id" uuid,
	"started_at" timestamp with time zone NOT NULL,
	"ended_at" timestamp with time zone,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "individual_session" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"game_session_id" uuid,
	"game_package_id" uuid,
	"package_type" "game_packages" NOT NULL,
	"time_value" integer,
	"match_value" integer,
	"age_group" "age_group" NOT NULL,
	"customer_type" "customer_type" NOT NULL,
	"total_customers" integer NOT NULL,
	"time_consumed" integer,
	"finished_at" timestamp with time zone,
	"amount" integer NOT NULL,
	"payment_method" "payment_method" NOT NULL,
	"status" "session_status" NOT NULL,
	"additional_notes" text,
	"refreshments_purchased" boolean,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "packages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"package" "game_packages" NOT NULL,
	"duration" integer NOT NULL,
	"price" integer NOT NULL,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "refreshment" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"type" "refreshment_type" NOT NULL,
	"stock" integer NOT NULL,
	"price" integer NOT NULL,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "refreshment_purchase" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"game_session_id" uuid,
	"refreshment_id" uuid NOT NULL,
	"amount" integer NOT NULL,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "role" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" "roles" NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"permissions" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "role_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "session_pause" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"individual_session_id" uuid NOT NULL,
	"type" "pause_type" NOT NULL,
	"paused_at" timestamp with time zone NOT NULL,
	"resumed_at" timestamp with time zone,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session_station" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"individual_session_id" uuid NOT NULL,
	"station_id" uuid,
	"started_at" timestamp with time zone NOT NULL,
	"ended_at" timestamp with time zone,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "station" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"console" "consoles" NOT NULL,
	"created_by" uuid NOT NULL,
	"deleted_at" timestamp with time zone,
	"deleted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"first_name" text NOT NULL,
	"last_name" text NOT NULL,
	"email" text NOT NULL,
	"role" "roles" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "customer" ADD CONSTRAINT "customer_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer" ADD CONSTRAINT "customer_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "expense" ADD CONSTRAINT "expense_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "expense" ADD CONSTRAINT "expense_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game" ADD CONSTRAINT "game_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game" ADD CONSTRAINT "game_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_package" ADD CONSTRAINT "game_package_game_id_game_id_fk" FOREIGN KEY ("game_id") REFERENCES "public"."game"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_package" ADD CONSTRAINT "game_package_game_package_id_packages_id_fk" FOREIGN KEY ("game_package_id") REFERENCES "public"."packages"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_package" ADD CONSTRAINT "game_package_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_package" ADD CONSTRAINT "game_package_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_session" ADD CONSTRAINT "game_session_customer_id_customer_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customer"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_session" ADD CONSTRAINT "game_session_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "game_session" ADD CONSTRAINT "game_session_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "individual_session" ADD CONSTRAINT "individual_session_game_session_id_game_session_id_fk" FOREIGN KEY ("game_session_id") REFERENCES "public"."game_session"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "individual_session" ADD CONSTRAINT "individual_session_game_package_id_game_package_id_fk" FOREIGN KEY ("game_package_id") REFERENCES "public"."game_package"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "individual_session" ADD CONSTRAINT "individual_session_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "individual_session" ADD CONSTRAINT "individual_session_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "packages" ADD CONSTRAINT "packages_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "packages" ADD CONSTRAINT "packages_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refreshment" ADD CONSTRAINT "refreshment_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refreshment" ADD CONSTRAINT "refreshment_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refreshment_purchase" ADD CONSTRAINT "refreshment_purchase_game_session_id_game_session_id_fk" FOREIGN KEY ("game_session_id") REFERENCES "public"."game_session"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refreshment_purchase" ADD CONSTRAINT "refreshment_purchase_refreshment_id_refreshment_id_fk" FOREIGN KEY ("refreshment_id") REFERENCES "public"."refreshment"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refreshment_purchase" ADD CONSTRAINT "refreshment_purchase_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "refreshment_purchase" ADD CONSTRAINT "refreshment_purchase_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "role" ADD CONSTRAINT "role_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_pause" ADD CONSTRAINT "session_pause_individual_session_id_individual_session_id_fk" FOREIGN KEY ("individual_session_id") REFERENCES "public"."individual_session"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_pause" ADD CONSTRAINT "session_pause_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_pause" ADD CONSTRAINT "session_pause_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_station" ADD CONSTRAINT "session_station_individual_session_id_individual_session_id_fk" FOREIGN KEY ("individual_session_id") REFERENCES "public"."individual_session"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_station" ADD CONSTRAINT "session_station_station_id_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."station"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_station" ADD CONSTRAINT "session_station_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session_station" ADD CONSTRAINT "session_station_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station" ADD CONSTRAINT "station_created_by_user_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station" ADD CONSTRAINT "station_deleted_by_user_id_fk" FOREIGN KEY ("deleted_by") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "customer_phone_uidx" ON "customer" USING btree ("phone");--> statement-breakpoint
CREATE INDEX "expense_date_idx" ON "expense" USING btree ("date");--> statement-breakpoint
CREATE UNIQUE INDEX "game_name_uidx" ON "game" USING btree ("name");--> statement-breakpoint
CREATE UNIQUE INDEX "game_package_game_package_idx" ON "game_package" USING btree ("game_id","game_package_id");--> statement-breakpoint
CREATE INDEX "game_package_game_idx" ON "game_package" USING btree ("game_id");--> statement-breakpoint
CREATE INDEX "game_session_customer_idx" ON "game_session" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "game_session_started_at_idx" ON "game_session" USING btree ("started_at");--> statement-breakpoint
CREATE INDEX "individual_session_game_session_idx" ON "individual_session" USING btree ("game_session_id");--> statement-breakpoint
CREATE INDEX "individual_session_created_at_idx" ON "individual_session" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "individual_session_live_idx" ON "individual_session" USING btree ("created_at") WHERE "individual_session"."status" = 'active';--> statement-breakpoint
CREATE INDEX "game_package_uidx" ON "packages" USING btree ("package");--> statement-breakpoint
CREATE UNIQUE INDEX "refreshment_name_uidx" ON "refreshment" USING btree ("name");--> statement-breakpoint
CREATE INDEX "refreshment_purchase_game_session_idx" ON "refreshment_purchase" USING btree ("game_session_id");--> statement-breakpoint
CREATE INDEX "refreshment_purchase_refreshment_idx" ON "refreshment_purchase" USING btree ("refreshment_id");--> statement-breakpoint
CREATE INDEX "refreshment_purchase_created_at_idx" ON "refreshment_purchase" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "session_pause_individual_session_idx" ON "session_pause" USING btree ("individual_session_id");--> statement-breakpoint
CREATE UNIQUE INDEX "session_pause_one_open_per_session_uidx" ON "session_pause" USING btree ("individual_session_id") WHERE "session_pause"."resumed_at" is null;--> statement-breakpoint
CREATE INDEX "session_station_individual_session_idx" ON "session_station" USING btree ("individual_session_id");--> statement-breakpoint
CREATE INDEX "session_station_station_started_idx" ON "session_station" USING btree ("station_id","started_at");--> statement-breakpoint
CREATE UNIQUE INDEX "session_station_one_open_per_station_uidx" ON "session_station" USING btree ("station_id") WHERE "session_station"."ended_at" is null;--> statement-breakpoint
CREATE UNIQUE INDEX "station_name_uidx" ON "station" USING btree ("name");