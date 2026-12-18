CREATE TABLE "users"(
    "user_id" UUID PRIMARY KEY,
    "email" VARCHAR(255) NOT NULL,
    "password" VARCHAR(255) NOT NULL UNIQUE,
    "name" VARCHAR(255) NOT NULL,
    "role" SERIAL NOT NULL,
    "is_varified" BOOLEAN NOT NULL,
    "is_active" BOOLEAN NOT NULL,
    "last_login" TIMESTAMP(0) NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "roles"(
    "role_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT NULL,
    "is_active" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "employees"(
    "employee_id" UUID PRIMARY KEY,
    "user" UUID NOT NULL,
    "phone" BIGINT NOT NULL,
    "image" VARCHAR(255) NULL,
    "gender" VARCHAR(255) CHECK ("gender" IN('male', 'female', 'others')) NULL,
    "date_of_birth" TIMESTAMP(0) NULL,
    "address" TEXT NOT NULL,
    "nid" BIGINT NOT NULL,
    "is_active" BOOLEAN NOT NULL,
    "joining_date" TIMESTAMP(0) NOT NULL,
    "designation" SERIAL NULL,
    "department" SERIAL NULL,
    "salary" INTEGER NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "designations"(
    "designation_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT NULL,
    "is_active" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "departments"(
    "department_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "head" UUID NOT NULL,
    "description" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "companies"(
    "company_id" UUID PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT NULL,
    "is_active" BOOLEAN NOT NULL,
    "phone" BIGINT NULL,
    "country" SERIAL NOT NULL,
    "email" VARCHAR(255) NULL,
    "whatsapp" BIGINT NULL,
    "clients" SERIAL NOT NULL,
    "logo" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "clients"(
    "client_id" UUID PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT NULL,
    "is_active" BOOLEAN NOT NULL,
    "phone" BIGINT NULL,
    "company" UUID[] NULL,
    "email" VARCHAR(255) NULL,
    "whatsapp" BIGINT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "countries"(
    "country_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "portfolios"(
    "portfolio_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "company" UUID NOT NULL,
    "thumbnail" VARCHAR(255) NOT NULL,
    "service_id" SERIAL NOT NULL,
    "industry_id" SERIAL NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "services"(
    "service_id" UUID PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "department" SERIAL[] NULL,
    "category" SERIAL NULL,
    "is_active" BOOLEAN NOT NULL,
    "tagline" VARCHAR(255) NULL,
    "icon" VARCHAR(255) NULL,
    "whatsapp" BIGINT NULL,
    "clients" SERIAL NOT NULL,
    "logo" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "service_categories"(
    "service_category_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "label" TEXT NULL,
    "is_active" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "service_details"(
    "service_details_id" SERIAL PRIMARY KEY,
    "service_id" SERIAL NOT NULL,
    "seo" UUID NOT NULL,
    "hero" jsonb NOT NULL,
    "overview" jsonb NOT NULL,
    "benefits" jsonb NOT NULL,
    "working_process" jsonb NOT NULL,
    "why_choose" jsonb NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "packages"(
    "portfolio_id" SERIAL PRIMARY KEY,
    "service_id" UUID NOT NULL,
    "badge" VARCHAR(255) NULL,
    "name" VARCHAR(255) NOT NULL,
    "company" UUID NOT NULL,
    "thumbnail" VARCHAR(255) NOT NULL,
    "new_column" BIGINT NOT NULL,
    "min_price" BIGINT NOT NULL,
    "max_price" BIGINT NULL,
    "currency" VARCHAR(255) NOT NULL,
    "what_includes" VARCHAR(255)[] NOT NULL,
    "delivery_duration" VARCHAR(255) NOT NULL,
    "revision" INTEGER NULL,
    "bug_support" VARCHAR(255) NULL,
    "suitable_for" VARCHAR(255)[] NULL,
    "project_details" jsonb NULL,
    "additional_add_ons" jsonb NULL,
    "sample" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "industries"(
    "industries_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "icon" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "products"(
    "products_id" SERIAL PRIMARY KEY,
    "companies" UUID[] NULL,
    "portfolio_id" SERIAL NULL,
    "name" VARCHAR(255) NOT NULL,
    "thumbnail" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "updated_at" TIMESTAMP(0) NOT NULL
);
CREATE TABLE "blogs"(
    "blog_id" UUID PRIMARY KEY,
    "title" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "content" TEXT NOT NULL,
    "thumbnails" VARCHAR(255) NOT NULL,
    "is_active" BOOLEAN NOT NULL,
    "tags" VARCHAR(255)[] NULL,
    "seo" UUID NOT NULL,
    "related_service" UUID[] NULL,
    "author" SERIAL NOT NULL,
    "created_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
    "updated_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL
);
CREATE TABLE "authors"(
    "author_id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NULL,
    "image" VARCHAR(255) NULL,
    "designation" VARCHAR(255) NULL,
    "created_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
    "updated_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL
);
CREATE TABLE "seo_metadata"(
    "seo_metadata_id" UUID PRIMARY KEY,
    "meta_title" VARCHAR(255) NOT NULL,
    "meta_description" TEXT NOT NULL,
    "keywords" VARCHAR(255)[] NULL,
    "og_image" VARCHAR(255) NULL,
    "page_key" VARCHAR(255) UNIQUE NULL,
    "created_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
    "updated_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL
);
CREATE TABLE "faqs"(
    "faq_id" SERIAL PRIMARY KEY,
    "question" VARCHAR(255) NOT NULL,
    "answer" TEXT NOT NULL,
    "category" VARCHAR(255) NULL,
    "related_to" UUID NULL,
    "created_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL,
    "updated_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL
);
CREATE TABLE "reviews"(
    "reviewId" VARCHAR(255) PRIMARY KEY,
    "name" VARCHAR(255) NULL,
    "photorl" VARCHAR(255) NULL,
    "stars" INTEGER NULL,
    "text" VARCHAR(255) NULL,
    "publishedAt:" VARCHAR(255) NULL,
    "reviewUrl" VARCHAR(255) NULL,
    "reviewerUrl" VARCHAR(255) NULL,
    "reviewerNumberOfReviews" INTEGER NULL,
    "isLocalGuide" BOOLEAN NULL DEFAULT FALSE,
    "likesCount" INTEGER NOT NULL DEFAULT 0,
    "ownerReply" jsonb NULL,
    "imageUrls" VARCHAR(255)[] NULL,
    "hidden" BOOLEAN NOT NULL DEFAULT FALSE,
    "created_at" TIMESTAMP(0) WITHOUT TIME ZONE NULL,
    "updated_at" TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL
);
ALTER TABLE
    "seo_metadata" ADD CONSTRAINT "seo_metadata_seo_metadata_id_foreign" FOREIGN KEY("seo_metadata_id") REFERENCES "blogs"("seo");
ALTER TABLE
    "seo_metadata" ADD CONSTRAINT "seo_metadata_seo_metadata_id_foreign" FOREIGN KEY("seo_metadata_id") REFERENCES "service_details"("seo");
ALTER TABLE
    "authors" ADD CONSTRAINT "authors_author_id_foreign" FOREIGN KEY("author_id") REFERENCES "blogs"("author");
ALTER TABLE
    "services" ADD CONSTRAINT "services_service_id_foreign" FOREIGN KEY("service_id") REFERENCES "faqs"("related_to");
ALTER TABLE
    "countries" ADD CONSTRAINT "countries_country_id_foreign" FOREIGN KEY("country_id") REFERENCES "companies"("country");
ALTER TABLE
    "clients" ADD CONSTRAINT "clients_company_foreign" FOREIGN KEY("company") REFERENCES "companies"("company_id");
ALTER TABLE
    "companies" ADD CONSTRAINT "companies_company_id_foreign" FOREIGN KEY("company_id") REFERENCES "products"("companies");
ALTER TABLE
    "departments" ADD CONSTRAINT "departments_department_id_foreign" FOREIGN KEY("department_id") REFERENCES "services"("department");
ALTER TABLE
    "designations" ADD CONSTRAINT "designations_designation_id_foreign" FOREIGN KEY("designation_id") REFERENCES "employees"("designation");
ALTER TABLE
    "roles" ADD CONSTRAINT "roles_role_id_foreign" FOREIGN KEY("role_id") REFERENCES "users"("role");
ALTER TABLE
    "industries" ADD CONSTRAINT "industries_industries_id_foreign" FOREIGN KEY("industries_id") REFERENCES "portfolios"("industry_id");
ALTER TABLE
    "services" ADD CONSTRAINT "services_service_id_foreign" FOREIGN KEY("service_id") REFERENCES "packages"("service_id");
ALTER TABLE
    "service_categories" ADD CONSTRAINT "service_categories_service_category_id_foreign" FOREIGN KEY("service_category_id") REFERENCES "services"("category");
ALTER TABLE
    "portfolios" ADD CONSTRAINT "portfolios_service_id_foreign" FOREIGN KEY("service_id") REFERENCES "services"("service_id");
ALTER TABLE
    "departments" ADD CONSTRAINT "departments_department_id_foreign" FOREIGN KEY("department_id") REFERENCES "employees"("department");
ALTER TABLE
    "portfolios" ADD CONSTRAINT "portfolios_portfolio_id_foreign" FOREIGN KEY("portfolio_id") REFERENCES "products"("portfolio_id");
ALTER TABLE
    "services" ADD CONSTRAINT "services_service_id_foreign" FOREIGN KEY("service_id") REFERENCES "service_details"("service_id");
ALTER TABLE
    "employees" ADD CONSTRAINT "employees_user_foreign" FOREIGN KEY("user") REFERENCES "users"("user_id");