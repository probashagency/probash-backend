CREATE TABLE "clients" (
	"client_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"phone" bigint,
	"email" varchar(255),
	"whatsapp" bigint,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "companies" (
	"company_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"phone" bigint,
	"country" integer NOT NULL,
	"email" varchar(255),
	"whatsapp" bigint,
	"logo" varchar(255) NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "company_clients" (
	"company_id" uuid NOT NULL,
	"client_id" uuid NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "company_clients_company_id_client_id_pk" PRIMARY KEY("company_id","client_id")
);
--> statement-breakpoint
CREATE TABLE "countries" (
	"country_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "countries_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "authors" (
	"author_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"email" varchar(255),
	"image" varchar(255),
	"designation" varchar(255),
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_services" (
	"blog_id" uuid NOT NULL,
	"service_id" uuid NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "blog_services_blog_id_service_id_pk" PRIMARY KEY("blog_id","service_id")
);
--> statement-breakpoint
CREATE TABLE "blogs" (
	"blog_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"content" text NOT NULL,
	"thumbnails" varchar(255) NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"tags" varchar(255)[],
	"seo" uuid NOT NULL,
	"author" integer NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "blogs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "faqs" (
	"faq_id" serial PRIMARY KEY NOT NULL,
	"question" varchar(255) NOT NULL,
	"answer" text NOT NULL,
	"category" varchar(255),
	"related_to" uuid,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reviews" (
	"reviewId" varchar(255) PRIMARY KEY NOT NULL,
	"name" varchar(255),
	"photorl" varchar(255),
	"stars" integer,
	"text" varchar(255),
	"publishedAt:" varchar(255),
	"reviewUrl" varchar(255),
	"reviewerUrl" varchar(255),
	"reviewerNumberOfReviews" integer,
	"isLocalGuide" boolean DEFAULT false,
	"likesCount" integer DEFAULT 0 NOT NULL,
	"ownerReply" jsonb,
	"imageUrls" varchar(255)[],
	"hidden" boolean DEFAULT false NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "departments" (
	"department_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"head" uuid,
	"description" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "designations" (
	"designation_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "employees" (
	"employee_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user" uuid NOT NULL,
	"phone" bigint NOT NULL,
	"image" varchar(255),
	"gender" varchar(255),
	"date_of_birth" timestamp (0),
	"address" text NOT NULL,
	"nid" bigint NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"joining_date" timestamp (0) NOT NULL,
	"designation" integer,
	"department" integer,
	"salary" integer NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "employees_user_unique" UNIQUE("user"),
	CONSTRAINT "employees_nid_unique" UNIQUE("nid")
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"role_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "roles_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"user_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" varchar(255) NOT NULL,
	"password" varchar(255) NOT NULL,
	"name" varchar(255) NOT NULL,
	"role" integer NOT NULL,
	"is_varified" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"last_login" timestamp (0),
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "packages" (
	"package_id" serial PRIMARY KEY NOT NULL,
	"service_id" uuid NOT NULL,
	"badge" varchar(255),
	"name" varchar(255) NOT NULL,
	"company" uuid NOT NULL,
	"thumbnail" varchar(255) NOT NULL,
	"new_column" bigint NOT NULL,
	"min_price" bigint NOT NULL,
	"max_price" bigint,
	"currency" varchar(255) NOT NULL,
	"what_includes" varchar(255)[] NOT NULL,
	"delivery_duration" varchar(255) NOT NULL,
	"revision" integer,
	"bug_support" varchar(255),
	"suitable_for" varchar(255)[],
	"project_details" jsonb,
	"additional_add_ons" jsonb,
	"sample" varchar(255) NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "seo_metadata" (
	"seo_metadata_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"meta_title" varchar(255) NOT NULL,
	"meta_description" text NOT NULL,
	"keywords" varchar(255)[],
	"og_image" varchar(255),
	"page_key" varchar(255),
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "seo_metadata_page_key_unique" UNIQUE("page_key")
);
--> statement-breakpoint
CREATE TABLE "service_categories" (
	"service_category_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"label" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "service_departments" (
	"service_id" uuid NOT NULL,
	"department_id" integer NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "service_departments_service_id_department_id_pk" PRIMARY KEY("service_id","department_id")
);
--> statement-breakpoint
CREATE TABLE "service_details" (
	"service_details_id" serial PRIMARY KEY NOT NULL,
	"service_id" uuid NOT NULL,
	"seo" uuid NOT NULL,
	"hero" jsonb NOT NULL,
	"overview" jsonb NOT NULL,
	"benefits" jsonb NOT NULL,
	"package" jsonb NOT NULL,
	"comparison" jsonb NOT NULL,
	"working_process" jsonb NOT NULL,
	"why_choose" jsonb NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "service_details_service_id_unique" UNIQUE("service_id")
);
--> statement-breakpoint
CREATE TABLE "services" (
	"service_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"category" integer,
	"is_active" boolean DEFAULT true NOT NULL,
	"tagline" varchar(255),
	"icon" varchar(255),
	"whatsapp" bigint,
	"logo" varchar(255) NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "services_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "industries" (
	"industries_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"icon" varchar(255) NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "industries_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "portfolios" (
	"portfolio_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"company" uuid NOT NULL,
	"thumbnail" varchar(255) NOT NULL,
	"service_id" uuid NOT NULL,
	"industry_id" integer NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_companies" (
	"product_id" integer NOT NULL,
	"company_id" uuid NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	CONSTRAINT "product_companies_product_id_company_id_pk" PRIMARY KEY("product_id","company_id")
);
--> statement-breakpoint
CREATE TABLE "products" (
	"products_id" serial PRIMARY KEY NOT NULL,
	"portfolio_id" integer,
	"name" varchar(255) NOT NULL,
	"thumbnail" varchar(255) NOT NULL,
	"created_at" timestamp (0) DEFAULT now() NOT NULL,
	"updated_at" timestamp (0) DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "companies" ADD CONSTRAINT "companies_country_countries_country_id_fk" FOREIGN KEY ("country") REFERENCES "public"."countries"("country_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "company_clients" ADD CONSTRAINT "company_clients_company_id_companies_company_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("company_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "company_clients" ADD CONSTRAINT "company_clients_client_id_clients_client_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("client_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "blog_services" ADD CONSTRAINT "blog_services_blog_id_blogs_blog_id_fk" FOREIGN KEY ("blog_id") REFERENCES "public"."blogs"("blog_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "blog_services" ADD CONSTRAINT "blog_services_service_id_services_service_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("service_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "blogs" ADD CONSTRAINT "blogs_seo_seo_metadata_seo_metadata_id_fk" FOREIGN KEY ("seo") REFERENCES "public"."seo_metadata"("seo_metadata_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "blogs" ADD CONSTRAINT "blogs_author_authors_author_id_fk" FOREIGN KEY ("author") REFERENCES "public"."authors"("author_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "faqs" ADD CONSTRAINT "faqs_related_to_services_service_id_fk" FOREIGN KEY ("related_to") REFERENCES "public"."services"("service_id") ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "departments" ADD CONSTRAINT "departments_head_employees_employee_id_fk" FOREIGN KEY ("head") REFERENCES "public"."employees"("employee_id") ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "employees" ADD CONSTRAINT "employees_user_users_user_id_fk" FOREIGN KEY ("user") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "employees" ADD CONSTRAINT "employees_designation_designations_designation_id_fk" FOREIGN KEY ("designation") REFERENCES "public"."designations"("designation_id") ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "employees" ADD CONSTRAINT "employees_department_departments_department_id_fk" FOREIGN KEY ("department") REFERENCES "public"."departments"("department_id") ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_role_roles_role_id_fk" FOREIGN KEY ("role") REFERENCES "public"."roles"("role_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "packages" ADD CONSTRAINT "packages_service_id_services_service_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("service_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "packages" ADD CONSTRAINT "packages_company_companies_company_id_fk" FOREIGN KEY ("company") REFERENCES "public"."companies"("company_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "service_departments" ADD CONSTRAINT "service_departments_service_id_services_service_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("service_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "service_departments" ADD CONSTRAINT "service_departments_department_id_departments_department_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."departments"("department_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "service_details" ADD CONSTRAINT "service_details_service_id_services_service_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("service_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "service_details" ADD CONSTRAINT "service_details_seo_seo_metadata_seo_metadata_id_fk" FOREIGN KEY ("seo") REFERENCES "public"."seo_metadata"("seo_metadata_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_category_service_categories_service_category_id_fk" FOREIGN KEY ("category") REFERENCES "public"."service_categories"("service_category_id") ON DELETE set null ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "portfolios" ADD CONSTRAINT "portfolios_company_companies_company_id_fk" FOREIGN KEY ("company") REFERENCES "public"."companies"("company_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "portfolios" ADD CONSTRAINT "portfolios_service_id_services_service_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("service_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "portfolios" ADD CONSTRAINT "portfolios_industry_id_industries_industries_id_fk" FOREIGN KEY ("industry_id") REFERENCES "public"."industries"("industries_id") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "product_companies" ADD CONSTRAINT "product_companies_product_id_products_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("products_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "product_companies" ADD CONSTRAINT "product_companies_company_id_companies_company_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("company_id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_portfolio_id_portfolios_portfolio_id_fk" FOREIGN KEY ("portfolio_id") REFERENCES "public"."portfolios"("portfolio_id") ON DELETE set null ON UPDATE cascade;