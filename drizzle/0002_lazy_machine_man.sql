ALTER TABLE "service_details" ADD COLUMN "team" jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "packages" DROP COLUMN "thumbnail";