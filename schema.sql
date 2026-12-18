-- =====================================================================
--  Probash schema — for the Neon SQL Editor (PostgreSQL 14+)
--  Safe to run more than once: tables, indexes and triggers are created
--  only if missing. Runs in a single transaction.
-- =====================================================================

BEGIN;

-- ---------------------------------------------------------------------
--  Auth & access
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "roles"(
    "role_id"       SERIAL PRIMARY KEY,
    "name"          VARCHAR(255) NOT NULL UNIQUE,
    "description"   TEXT NULL,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "users"(
    "user_id"       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "email"         VARCHAR(255) NOT NULL,
    "password"      VARCHAR(255) NOT NULL,
    "name"          VARCHAR(255) NOT NULL,
    "role"          INTEGER NOT NULL
                    REFERENCES "roles"("role_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "is_varified"   BOOLEAN NOT NULL DEFAULT FALSE,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "last_login"    TIMESTAMP(0) NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------
--  Organisation
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "designations"(
    "designation_id" SERIAL PRIMARY KEY,
    "name"           VARCHAR(255) NOT NULL,
    "description"    TEXT NULL,
    "is_active"      BOOLEAN NOT NULL DEFAULT TRUE,
    "created_at"     TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"     TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- "head" points to employees, and employees points back to departments.
-- That circle means one foreign key has to be added after both tables
-- exist: see "departments_head_foreign" near the end of this file.
CREATE TABLE IF NOT EXISTS "departments"(
    "department_id" SERIAL PRIMARY KEY,
    "name"          VARCHAR(255) NOT NULL,
    "head"          UUID NULL,
    "description"   TEXT NOT NULL,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "employees"(
    "employee_id"   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "user"          UUID NOT NULL UNIQUE
                    REFERENCES "users"("user_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "phone"         BIGINT NOT NULL,
    "image"         VARCHAR(255) NULL,
    "gender"        VARCHAR(255) NULL CHECK ("gender" IN ('male', 'female', 'others')),
    "date_of_birth" TIMESTAMP(0) NULL,
    "address"       TEXT NOT NULL,
    "nid"           BIGINT NOT NULL,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "joining_date"  TIMESTAMP(0) NOT NULL,
    "designation"   INTEGER NULL
                    REFERENCES "designations"("designation_id") ON UPDATE CASCADE ON DELETE SET NULL,
    "department"    INTEGER NULL
                    REFERENCES "departments"("department_id") ON UPDATE CASCADE ON DELETE SET NULL,
    "salary"        INTEGER NOT NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------
--  Companies & clients
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "countries"(
    "country_id"    SERIAL PRIMARY KEY,
    "name"          VARCHAR(255) NOT NULL UNIQUE,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "companies"(
    "company_id"    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name"          VARCHAR(255) NOT NULL,
    "description"   TEXT NULL,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "phone"         BIGINT NULL,
    "country"       INTEGER NOT NULL
                    REFERENCES "countries"("country_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "email"         VARCHAR(255) NULL,
    "whatsapp"      BIGINT NULL,
    "logo"          VARCHAR(255) NOT NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "clients"(
    "client_id"     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name"          VARCHAR(255) NOT NULL,
    "description"   TEXT NULL,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "phone"         BIGINT NULL,
    "email"         VARCHAR(255) NULL,
    "whatsapp"      BIGINT NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- Replaces companies.clients and clients.company (UUID[]):
-- PostgreSQL cannot put a foreign key on an array column.
CREATE TABLE IF NOT EXISTS "company_clients"(
    "company_id"    UUID NOT NULL
                    REFERENCES "companies"("company_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "client_id"     UUID NOT NULL
                    REFERENCES "clients"("client_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    PRIMARY KEY ("company_id", "client_id")
);

-- ---------------------------------------------------------------------
--  Services
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "service_categories"(
    "service_category_id" SERIAL PRIMARY KEY,
    "name"                VARCHAR(255) NOT NULL,
    "label"               TEXT NULL,
    "is_active"           BOOLEAN NOT NULL DEFAULT TRUE,
    "created_at"          TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"          TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "services"(
    "service_id"    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "name"          VARCHAR(255) NOT NULL,
    "slug"          VARCHAR(255) NOT NULL UNIQUE,
    "category"      INTEGER NULL
                    REFERENCES "service_categories"("service_category_id") ON UPDATE CASCADE ON DELETE SET NULL,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "tagline"       VARCHAR(255) NULL,
    "icon"          VARCHAR(255) NULL,
    "whatsapp"      BIGINT NULL,
    "logo"          VARCHAR(255) NOT NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- Replaces services.department (SERIAL[]).
CREATE TABLE IF NOT EXISTS "service_departments"(
    "service_id"    UUID NOT NULL
                    REFERENCES "services"("service_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "department_id" INTEGER NOT NULL
                    REFERENCES "departments"("department_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    PRIMARY KEY ("service_id", "department_id")
);

CREATE TABLE IF NOT EXISTS "seo_metadata"(
    "seo_metadata_id"  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "meta_title"       VARCHAR(255) NOT NULL,
    "meta_description" TEXT NOT NULL,
    "keywords"         VARCHAR(255)[] NULL,
    "og_image"         VARCHAR(255) NULL,
    "page_key"         VARCHAR(255) NULL UNIQUE,
    "created_at"       TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"       TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "service_details"(
    "service_details_id" SERIAL PRIMARY KEY,
    "service_id"         UUID NOT NULL UNIQUE
                         REFERENCES "services"("service_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "seo"                UUID NOT NULL
                         REFERENCES "seo_metadata"("seo_metadata_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "hero"               JSONB NOT NULL,
    "overview"           JSONB NOT NULL,
    "benefits"           JSONB NOT NULL,
    "package"            JSONB NOT NULL,
    "comparison"         JSONB NOT NULL,
    "working_process"    JSONB NOT NULL,
    "why_choose"         JSONB NOT NULL,
    "created_at"         TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"         TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "packages"(
    "package_id"         SERIAL PRIMARY KEY,
    "service_id"         UUID NOT NULL
                         REFERENCES "services"("service_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "badge"              VARCHAR(255) NULL,
    "name"               VARCHAR(255) NOT NULL,
    "company"            UUID NOT NULL
                         REFERENCES "companies"("company_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "thumbnail"          VARCHAR(255) NOT NULL,
    "new_column"         BIGINT NOT NULL,
    "min_price"          BIGINT NOT NULL,
    "max_price"          BIGINT NULL,
    "currency"           VARCHAR(255) NOT NULL,
    "what_includes"      VARCHAR(255)[] NOT NULL,
    "delivery_duration"  VARCHAR(255) NOT NULL,
    "revision"           INTEGER NULL,
    "bug_support"        VARCHAR(255) NULL,
    "suitable_for"       VARCHAR(255)[] NULL,
    "project_details"    JSONB NULL,
    "additional_add_ons" JSONB NULL,
    "sample"             VARCHAR(255) NOT NULL,
    "created_at"         TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"         TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------
--  Portfolio & products
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "industries"(
    "industries_id" SERIAL PRIMARY KEY,
    "name"          VARCHAR(255) NOT NULL UNIQUE,
    "icon"          VARCHAR(255) NOT NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "portfolios"(
    "portfolio_id"  SERIAL PRIMARY KEY,
    "name"          VARCHAR(255) NOT NULL,
    "company"       UUID NOT NULL
                    REFERENCES "companies"("company_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "thumbnail"     VARCHAR(255) NOT NULL,
    "service_id"    UUID NOT NULL
                    REFERENCES "services"("service_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "industry_id"   INTEGER NOT NULL
                    REFERENCES "industries"("industries_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "products"(
    "products_id"   SERIAL PRIMARY KEY,
    "portfolio_id"  INTEGER NULL
                    REFERENCES "portfolios"("portfolio_id") ON UPDATE CASCADE ON DELETE SET NULL,
    "name"          VARCHAR(255) NOT NULL,
    "thumbnail"     VARCHAR(255) NOT NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- Replaces products.companies (UUID[]).
CREATE TABLE IF NOT EXISTS "product_companies"(
    "product_id"    INTEGER NOT NULL
                    REFERENCES "products"("products_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "company_id"    UUID NOT NULL
                    REFERENCES "companies"("company_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    PRIMARY KEY ("product_id", "company_id")
);

-- ---------------------------------------------------------------------
--  Content
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "authors"(
    "author_id"     SERIAL PRIMARY KEY,
    "name"          VARCHAR(255) NOT NULL,
    "email"         VARCHAR(255) NULL,
    "image"         VARCHAR(255) NULL,
    "designation"   VARCHAR(255) NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "blogs"(
    "blog_id"       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "title"         VARCHAR(255) NOT NULL,
    "slug"          VARCHAR(255) NOT NULL UNIQUE,
    "content"       TEXT NOT NULL,
    "thumbnails"    VARCHAR(255) NOT NULL,
    "is_active"     BOOLEAN NOT NULL DEFAULT TRUE,
    "tags"          VARCHAR(255)[] NULL,
    "seo"           UUID NOT NULL
                    REFERENCES "seo_metadata"("seo_metadata_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "author"        INTEGER NOT NULL
                    REFERENCES "authors"("author_id") ON UPDATE CASCADE ON DELETE RESTRICT,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- Replaces blogs.related_service (UUID[]).
CREATE TABLE IF NOT EXISTS "blog_services"(
    "blog_id"       UUID NOT NULL
                    REFERENCES "blogs"("blog_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "service_id"    UUID NOT NULL
                    REFERENCES "services"("service_id") ON UPDATE CASCADE ON DELETE CASCADE,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    PRIMARY KEY ("blog_id", "service_id")
);

CREATE TABLE IF NOT EXISTS "faqs"(
    "faq_id"        SERIAL PRIMARY KEY,
    "question"      VARCHAR(255) NOT NULL,
    "answer"        TEXT NOT NULL,
    "category"      VARCHAR(255) NULL,
    "related_to"    UUID NULL
                    REFERENCES "services"("service_id") ON UPDATE CASCADE ON DELETE SET NULL,
    "created_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"    TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "reviews"(
    "reviewId"                VARCHAR(255) PRIMARY KEY,
    "name"                    VARCHAR(255) NULL,
    "photorl"                 VARCHAR(255) NULL,
    "stars"                   INTEGER NULL CHECK ("stars" BETWEEN 1 AND 5),
    "text"                    VARCHAR(255) NULL,
    "publishedAt:"            VARCHAR(255) NULL,
    "reviewUrl"               VARCHAR(255) NULL,
    "reviewerUrl"             VARCHAR(255) NULL,
    "reviewerNumberOfReviews" INTEGER NULL,
    "isLocalGuide"            BOOLEAN NULL DEFAULT FALSE,
    "likesCount"              INTEGER NOT NULL DEFAULT 0,
    "ownerReply"              JSONB NULL,
    "imageUrls"               VARCHAR(255)[] NULL,
    "hidden"                  BOOLEAN NOT NULL DEFAULT FALSE,
    "created_at"              TIMESTAMP(0) NOT NULL DEFAULT NOW(),
    "updated_at"              TIMESTAMP(0) NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------
--  Circular foreign key: departments.head -> employees
--  (cannot go inside CREATE TABLE because employees does not exist yet)
-- ---------------------------------------------------------------------

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'departments_head_foreign'
    ) THEN
        ALTER TABLE "departments"
            ADD CONSTRAINT "departments_head_foreign"
            FOREIGN KEY ("head") REFERENCES "employees"("employee_id")
            ON UPDATE CASCADE ON DELETE SET NULL;
    END IF;
END $$;

-- ---------------------------------------------------------------------
--  Indexes
--  (PostgreSQL indexes primary keys and UNIQUE columns automatically,
--   but NOT foreign key columns, so those are indexed here.)
-- ---------------------------------------------------------------------

-- users: case-insensitive unique email, used for login lookups
CREATE UNIQUE INDEX IF NOT EXISTS "users_email_lower_key" ON "users" (LOWER("email"));
CREATE INDEX IF NOT EXISTS "users_role_idx"              ON "users" ("role");
CREATE INDEX IF NOT EXISTS "users_is_active_idx"         ON "users" ("is_active");

-- employees
CREATE INDEX IF NOT EXISTS "employees_designation_idx"   ON "employees" ("designation");
CREATE INDEX IF NOT EXISTS "employees_department_idx"    ON "employees" ("department");
CREATE UNIQUE INDEX IF NOT EXISTS "employees_nid_key"    ON "employees" ("nid");
CREATE INDEX IF NOT EXISTS "employees_phone_idx"         ON "employees" ("phone");

-- departments
CREATE INDEX IF NOT EXISTS "departments_head_idx"        ON "departments" ("head");

-- companies & clients
CREATE INDEX IF NOT EXISTS "companies_country_idx"       ON "companies" ("country");
CREATE INDEX IF NOT EXISTS "companies_email_idx"         ON "companies" (LOWER("email"));
CREATE INDEX IF NOT EXISTS "clients_email_idx"           ON "clients" (LOWER("email"));
CREATE INDEX IF NOT EXISTS "company_clients_client_idx"  ON "company_clients" ("client_id");

-- services
CREATE INDEX IF NOT EXISTS "services_category_idx"       ON "services" ("category");
CREATE INDEX IF NOT EXISTS "services_is_active_idx"      ON "services" ("is_active");
CREATE INDEX IF NOT EXISTS "service_departments_dept_idx" ON "service_departments" ("department_id");
CREATE INDEX IF NOT EXISTS "service_details_seo_idx"     ON "service_details" ("seo");
CREATE INDEX IF NOT EXISTS "packages_service_idx"        ON "packages" ("service_id");
CREATE INDEX IF NOT EXISTS "packages_company_idx"        ON "packages" ("company");

-- portfolio & products
CREATE INDEX IF NOT EXISTS "portfolios_company_idx"      ON "portfolios" ("company");
CREATE INDEX IF NOT EXISTS "portfolios_service_idx"      ON "portfolios" ("service_id");
CREATE INDEX IF NOT EXISTS "portfolios_industry_idx"     ON "portfolios" ("industry_id");
CREATE INDEX IF NOT EXISTS "products_portfolio_idx"      ON "products" ("portfolio_id");
CREATE INDEX IF NOT EXISTS "product_companies_company_idx" ON "product_companies" ("company_id");

-- content
CREATE INDEX IF NOT EXISTS "authors_email_idx"           ON "authors" (LOWER("email"));
CREATE INDEX IF NOT EXISTS "blogs_seo_idx"               ON "blogs" ("seo");
CREATE INDEX IF NOT EXISTS "blogs_author_idx"            ON "blogs" ("author");
CREATE INDEX IF NOT EXISTS "blogs_active_created_idx"    ON "blogs" ("is_active", "created_at" DESC);
CREATE INDEX IF NOT EXISTS "blogs_tags_gin_idx"          ON "blogs" USING GIN ("tags");
CREATE INDEX IF NOT EXISTS "blog_services_service_idx"   ON "blog_services" ("service_id");
CREATE INDEX IF NOT EXISTS "faqs_related_to_idx"         ON "faqs" ("related_to");
CREATE INDEX IF NOT EXISTS "faqs_category_idx"           ON "faqs" ("category");
CREATE INDEX IF NOT EXISTS "reviews_hidden_idx"          ON "reviews" ("hidden");

-- ---------------------------------------------------------------------
--  updated_at trigger
-- ---------------------------------------------------------------------

CREATE OR REPLACE FUNCTION "set_updated_at"()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW."updated_at" := NOW();
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER "roles_set_updated_at"              BEFORE UPDATE ON "roles"              FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "users_set_updated_at"              BEFORE UPDATE ON "users"              FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "designations_set_updated_at"       BEFORE UPDATE ON "designations"       FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "departments_set_updated_at"        BEFORE UPDATE ON "departments"        FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "employees_set_updated_at"          BEFORE UPDATE ON "employees"          FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "countries_set_updated_at"          BEFORE UPDATE ON "countries"          FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "companies_set_updated_at"          BEFORE UPDATE ON "companies"          FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "clients_set_updated_at"            BEFORE UPDATE ON "clients"            FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "service_categories_set_updated_at" BEFORE UPDATE ON "service_categories" FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "services_set_updated_at"           BEFORE UPDATE ON "services"           FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "seo_metadata_set_updated_at"       BEFORE UPDATE ON "seo_metadata"       FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "service_details_set_updated_at"    BEFORE UPDATE ON "service_details"    FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "packages_set_updated_at"           BEFORE UPDATE ON "packages"           FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "industries_set_updated_at"         BEFORE UPDATE ON "industries"         FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "portfolios_set_updated_at"         BEFORE UPDATE ON "portfolios"         FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "products_set_updated_at"           BEFORE UPDATE ON "products"           FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "authors_set_updated_at"            BEFORE UPDATE ON "authors"            FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "blogs_set_updated_at"              BEFORE UPDATE ON "blogs"              FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "faqs_set_updated_at"               BEFORE UPDATE ON "faqs"               FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();
CREATE OR REPLACE TRIGGER "reviews_set_updated_at"            BEFORE UPDATE ON "reviews"            FOR EACH ROW EXECUTE FUNCTION "set_updated_at"();

COMMIT;
