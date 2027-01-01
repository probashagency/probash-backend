import { jsonb, pgTable, serial, uuid } from "drizzle-orm/pg-core";
import { services } from "./services";
import { seoMetadata } from "../seo";
import { timestamps } from "../../utils";

// Shapes of the JSONB sections. Keep in sync with upsertServiceDetailsSchema in
// modules/services/service/service.validation.ts.
type Optional<T> = T | null | undefined;
type Heading = { badge?: Optional<string>; title: string; subtext: string };
type Card = { icon: string; title: string; subtext: string };

export type ServiceHero = Heading & {
  cta_text?: Optional<string>;
  cta_label?: Optional<string>;
  wp_cta_text?: Optional<string>;
  wp_cta_label?: Optional<string>;
  features?: Optional<string[]>;
  stats: { icon: string; label: string; value: string }[];
};
export type ServiceOverview = Heading & { img_url: string };
export type ServiceBenefits = Heading & { points: Card[] };
export type ServicePackageSection = Heading;
export type ServiceComparison = Heading & { table: string };
export type ServiceWorkingProcess = Heading & { steps: Card[] };
export type ServiceWhyChoose = Heading & { img_url: string; points: Card[] };
export type ServicePortfolioSection = Heading;
export type ServiceTeamSection = Heading;
export type ServiceFaqsSection = Heading;

export const serviceDetails = pgTable("service_details", {
  serviceDetailsId: serial("service_details_id").primaryKey(),
  serviceId: uuid("service_id")
    .notNull()
    .unique()
    .references(() => services.serviceId, { onUpdate: "cascade", onDelete: "cascade" }),
  seo: uuid("seo")
    .notNull()
    .references(() => seoMetadata.seoMetadataId, { onUpdate: "cascade", onDelete: "cascade" }),
  hero: jsonb("hero").$type<ServiceHero>().notNull(),
  overview: jsonb("overview").$type<ServiceOverview>().notNull(),
  benefits: jsonb("benefits").$type<ServiceBenefits>().notNull(),
  package: jsonb("package").$type<ServicePackageSection>().notNull(),
  comparison: jsonb("comparison").$type<ServiceComparison>(),
  workingProcess: jsonb("working_process").$type<ServiceWorkingProcess>().notNull(),
  whyChoose: jsonb("why_choose").$type<ServiceWhyChoose>().notNull(),
  portfolio: jsonb("portfolio").$type<ServicePortfolioSection>().notNull(),
  team: jsonb("team").$type<ServiceTeamSection>().notNull(),
  faqs: jsonb("faqs").$type<ServiceFaqsSection>().notNull(),
  ...timestamps,
});