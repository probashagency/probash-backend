ALTER TABLE "services" DROP COLUMN "logo";--> statement-breakpoint
ALTER TABLE "services" ALTER COLUMN "icon" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "blogs" RENAME COLUMN "thumbnails" TO "thumbnail";--> statement-breakpoint
ALTER TABLE "packages" DROP CONSTRAINT "packages_company_companies_company_id_fk";--> statement-breakpoint
ALTER TABLE "packages" DROP COLUMN "company";--> statement-breakpoint
ALTER TABLE "packages" DROP COLUMN "new_column";--> statement-breakpoint
ALTER TABLE "service_details" ALTER COLUMN "comparison" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "service_details" ADD COLUMN "portfolio" jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "service_details" ADD COLUMN "faqs" jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "countries" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "countries" DROP COLUMN "updated_at";--> statement-breakpoint
ALTER TABLE "industries" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "industries" DROP COLUMN "updated_at";--> statement-breakpoint
ALTER TABLE "service_categories" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "service_categories" DROP COLUMN "updated_at";--> statement-breakpoint
ALTER TABLE "blog_services" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "company_clients" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "product_companies" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "service_departments" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "blogs" DROP CONSTRAINT "blogs_seo_seo_metadata_seo_metadata_id_fk";--> statement-breakpoint
ALTER TABLE "blogs" ADD CONSTRAINT "blogs_seo_seo_metadata_seo_metadata_id_fk" FOREIGN KEY ("seo") REFERENCES "public"."seo_metadata"("seo_metadata_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "blogs" DROP CONSTRAINT "blogs_author_authors_author_id_fk";--> statement-breakpoint
ALTER TABLE "blogs" ADD CONSTRAINT "blogs_author_authors_author_id_fk" FOREIGN KEY ("author") REFERENCES "public"."authors"("author_id") ON DELETE no action ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "service_details" DROP CONSTRAINT "service_details_seo_seo_metadata_seo_metadata_id_fk";--> statement-breakpoint
ALTER TABLE "service_details" ADD CONSTRAINT "service_details_seo_seo_metadata_seo_metadata_id_fk" FOREIGN KEY ("seo") REFERENCES "public"."seo_metadata"("seo_metadata_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "employees" DROP CONSTRAINT "employees_designation_designations_designation_id_fk";--> statement-breakpoint
ALTER TABLE "employees" ADD CONSTRAINT "employees_designation_designations_designation_id_fk" FOREIGN KEY ("designation") REFERENCES "public"."designations"("designation_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "employees" DROP CONSTRAINT "employees_department_departments_department_id_fk";--> statement-breakpoint
ALTER TABLE "employees" ADD CONSTRAINT "employees_department_departments_department_id_fk" FOREIGN KEY ("department") REFERENCES "public"."departments"("department_id") ON DELETE restrict ON UPDATE cascade;
