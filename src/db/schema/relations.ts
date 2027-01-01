import { relations } from "drizzle-orm";
import { clients, companies, companyClients, countries } from "./companies";
import { authors } from "./contents/articles/author";
import { blogServices, blogs } from "./contents/articles/blog";
import { faqs } from "./contents/faq";
import { industries, portfolios, productCompanies, products } from "./contents/portfolios";
import { seoMetadata } from "./contents/seo";
import { packages } from "./contents/services/packages";
import { serviceCategories } from "./contents/services/service-category";
import { serviceDetails } from "./contents/services/service-details";
import { serviceDepartments, services } from "./contents/services/services";
import { departments } from "./user/department";
import { designations } from "./user/designation";
import { employees } from "./user/employee";
import { roles } from "./user/roles";
import { users } from "./user/users";

// ---------- users & organisation ----------
export const rolesRelations = relations(roles, ({ many }) => ({
  users: many(users),
}));

export const usersRelations = relations(users, ({ one }) => ({
  role: one(roles, { fields: [users.role], references: [roles.roleId] }),
  employee: one(employees),
}));

export const designationsRelations = relations(designations, ({ many }) => ({
  employees: many(employees),
}));

export const departmentsRelations = relations(departments, ({ one, many }) => ({
  headEmployee: one(employees, {
    fields: [departments.head],
    references: [employees.employeeId],
  }),
  employees: many(employees, { relationName: "employee_department" }),
  services: many(serviceDepartments),
}));

export const employeesRelations = relations(employees, ({ one }) => ({
  user: one(users, { fields: [employees.user], references: [users.userId] }),
  designation: one(designations, {
    fields: [employees.designation],
    references: [designations.designationId],
  }),
  department: one(departments, {
    fields: [employees.department],
    references: [departments.departmentId],
    relationName: "employee_department",
  }),
}));

// ---------- companies & clients ----------
export const countriesRelations = relations(countries, ({ many }) => ({
  companies: many(companies),
}));

export const companiesRelations = relations(companies, ({ one, many }) => ({
  country: one(countries, { fields: [companies.country], references: [countries.countryId] }),
  clients: many(companyClients),
  portfolios: many(portfolios),
  products: many(productCompanies),
}));

export const clientsRelations = relations(clients, ({ many }) => ({
  companies: many(companyClients),
}));

export const companyClientsRelations = relations(companyClients, ({ one }) => ({
  company: one(companies, { fields: [companyClients.companyId], references: [companies.companyId] }),
  client: one(clients, { fields: [companyClients.clientId], references: [clients.clientId] }),
}));

// ---------- services ----------
export const serviceCategoriesRelations = relations(serviceCategories, ({ many }) => ({
  services: many(services),
}));

export const servicesRelations = relations(services, ({ one, many }) => ({
  category: one(serviceCategories, {
    fields: [services.category],
    references: [serviceCategories.serviceCategoryId],
  }),
  details: one(serviceDetails),
  packages: many(packages),
  departments: many(serviceDepartments),
  portfolios: many(portfolios),
  faqs: many(faqs),
  blogs: many(blogServices),
}));

export const serviceDepartmentsRelations = relations(serviceDepartments, ({ one }) => ({
  service: one(services, { fields: [serviceDepartments.serviceId], references: [services.serviceId] }),
  department: one(departments, {
    fields: [serviceDepartments.departmentId],
    references: [departments.departmentId],
  }),
}));

export const seoMetadataRelations = relations(seoMetadata, ({ many }) => ({
  serviceDetails: many(serviceDetails),
  blogs: many(blogs),
}));

export const serviceDetailsRelations = relations(serviceDetails, ({ one }) => ({
  service: one(services, { fields: [serviceDetails.serviceId], references: [services.serviceId] }),
  seo: one(seoMetadata, { fields: [serviceDetails.seo], references: [seoMetadata.seoMetadataId] }),
}));

export const packagesRelations = relations(packages, ({ one }) => ({
  service: one(services, { fields: [packages.serviceId], references: [services.serviceId] }),
}));

// ---------- portfolio & products ----------
export const industriesRelations = relations(industries, ({ many }) => ({
  portfolios: many(portfolios),
}));

export const portfoliosRelations = relations(portfolios, ({ one, many }) => ({
  company: one(companies, { fields: [portfolios.company], references: [companies.companyId] }),
  service: one(services, { fields: [portfolios.serviceId], references: [services.serviceId] }),
  industry: one(industries, { fields: [portfolios.industryId], references: [industries.industryId] }),
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  portfolio: one(portfolios, { fields: [products.portfolioId], references: [portfolios.portfolioId] }),
  companies: many(productCompanies),
}));

export const productCompaniesRelations = relations(productCompanies, ({ one }) => ({
  product: one(products, { fields: [productCompanies.productId], references: [products.productId] }),
  company: one(companies, { fields: [productCompanies.companyId], references: [companies.companyId] }),
}));

// ---------- content ----------
export const authorsRelations = relations(authors, ({ many }) => ({
  blogs: many(blogs),
}));

export const blogsRelations = relations(blogs, ({ one, many }) => ({
  author: one(authors, { fields: [blogs.author], references: [authors.authorId] }),
  seo: one(seoMetadata, { fields: [blogs.seo], references: [seoMetadata.seoMetadataId] }),
  services: many(blogServices),
}));

export const blogServicesRelations = relations(blogServices, ({ one }) => ({
  blog: one(blogs, { fields: [blogServices.blogId], references: [blogs.blogId] }),
  service: one(services, { fields: [blogServices.serviceId], references: [services.serviceId] }),
}));

export const faqsRelations = relations(faqs, ({ one }) => ({
  service: one(services, { fields: [faqs.relatedTo], references: [services.serviceId] }),
}));
