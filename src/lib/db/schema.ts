import { boolean, integer, numeric, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const user = pgTable("user", { id: text("id").primaryKey(), name: text("name").notNull(), email: text("email").notNull().unique(), emailVerified: boolean("emailVerified").notNull().default(false), image: text("image"), createdAt: timestamp("createdAt").notNull().defaultNow(), updatedAt: timestamp("updatedAt").notNull().defaultNow() });
export const session = pgTable("session", { id: text("id").primaryKey(), expiresAt: timestamp("expiresAt").notNull(), token: text("token").notNull().unique(), createdAt: timestamp("createdAt").notNull().defaultNow(), updatedAt: timestamp("updatedAt").notNull().defaultNow(), ipAddress: text("ipAddress"), userAgent: text("userAgent"), userId: text("userId").notNull() });
export const sessionRelations = relations(session, ({ one }) => ({ user: one(user, { fields: [session.userId], references: [user.id] }) }));
export const account = pgTable("account", { id: text("id").primaryKey(), accountId: text("accountId").notNull(), providerId: text("providerId").notNull(), userId: text("userId").notNull(), accessToken: text("accessToken"), refreshToken: text("refreshToken"), idToken: text("idToken"), accessTokenExpiresAt: timestamp("accessTokenExpiresAt"), refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"), scope: text("scope"), password: text("password"), createdAt: timestamp("createdAt").notNull().defaultNow(), updatedAt: timestamp("updatedAt").notNull().defaultNow() });
export const verification = pgTable("verification", { id: text("id").primaryKey(), identifier: text("identifier").notNull(), value: text("value").notNull(), expiresAt: timestamp("expiresAt").notNull(), createdAt: timestamp("createdAt").notNull().defaultNow(), updatedAt: timestamp("updatedAt").notNull().defaultNow() });
export const userRelations = relations(user, ({ many }) => ({ sessions: many(session), accounts: many(account) }));
export const accountRelations = relations(account, ({ one }) => ({ user: one(user, { fields: [account.userId], references: [user.id] }) }));

export const shopProducts = pgTable("shop_products", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: text("price").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  status: text("status").notNull().default("published"), // "draft" | "published" | "archived"
  senderPhone: text("sender_phone"),
  rawMessage: text("raw_message"),
  specs: text("specs"),
  condition: text("condition").default("Ex-UK Grade A"),
  warranty: text("warranty").default("6 Months Warranty"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const aboutProfiles = pgTable("about_profiles", { id: text("id").primaryKey(), name: text("name").notNull(), role: text("role").notNull(), bio: text("bio").notNull(), imageUrl: text("image_url").notNull(), profileType: text("profile_type").notNull().default("team"), sortOrder: integer("sort_order").notNull().default(0), isPublished: boolean("is_published").notNull().default(true), createdAt: timestamp("created_at").notNull().defaultNow(), updatedAt: timestamp("updated_at").notNull().defaultNow() });
export const aboutCompanyContent = pgTable("about_company_content", { id: text("id").primaryKey(), story: text("story").notNull().default(""), history: text("history").notNull().default(""), mission: text("mission").notNull().default(""), vision: text("vision").notNull().default(""), teamIntro: text("team_intro").notNull().default(""), updatedAt: timestamp("updated_at").notNull().defaultNow() });
export const invoices = pgTable("invoices", { id: text("id").primaryKey(), invoiceNumber: text("invoice_number").notNull().unique(), documentType: text("document_type").notNull().default("invoice"), customerName: text("customer_name").notNull(), customerEmail: text("customer_email"), customerPhone: text("customer_phone"), customerPin: text("customer_pin"), sellerName: text("seller_name").notNull().default("Zollani Tech Limited"), sellerPin: text("seller_pin"), sellerAddress: text("seller_address").notNull().default("Nairobi, Kenya"), currency: text("currency").notNull().default("KES"), subtotal: numeric("subtotal", { precision: 12, scale: 2 }).notNull().default("0"), vatRate: numeric("vat_rate", { precision: 5, scale: 2 }).notNull().default("16"), vatAmount: numeric("vat_amount", { precision: 12, scale: 2 }).notNull().default("0"), total: numeric("total", { precision: 12, scale: 2 }).notNull().default("0"), paymentStatus: text("payment_status").notNull().default("unpaid"), etimsStatus: text("etims_status").notNull().default("pending"), etimsControlNumber: text("etims_control_number"), etimsQrCode: text("etims_qr_code"), notes: text("notes"), issuedAt: timestamp("issued_at").notNull().defaultNow(), updatedAt: timestamp("updated_at").notNull().defaultNow() });
export const partners = pgTable("partners", { id: text("id").primaryKey(), name: text("name").notNull(), description: text("description").notNull().default(""), logoUrl: text("logo_url").notNull().default(""), websiteUrl: text("website_url").notNull().default(""), sortOrder: integer("sort_order").notNull().default(0), isPublished: boolean("is_published").notNull().default(true), createdAt: timestamp("created_at").notNull().defaultNow(), updatedAt: timestamp("updated_at").notNull().defaultNow() });
export const productImages = pgTable("product_images", { id: text("id").primaryKey(), productId: text("product_id").notNull(), imageUrl: text("image_url").notNull(), sortOrder: integer("sort_order").notNull().default(0), createdAt: timestamp("created_at").notNull().defaultNow() });
export const testimonials = pgTable("testimonials", { id: text("id").primaryKey(), name: text("name").notNull(), role: text("role").notNull().default(""), companyOrLocation: text("company_or_location").notNull().default(""), rating: integer("rating").notNull().default(5), quote: text("quote").notNull(), category: text("category").notNull().default("repair"), status: text("status").notNull().default("pending"), createdAt: timestamp("created_at").notNull().defaultNow(), updatedAt: timestamp("updated_at").notNull().defaultNow() });
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  consentedAt: timestamp("consented_at").notNull().defaultNow(),
});
export const invoiceItems = pgTable("invoice_items", { id: text("id").primaryKey(), invoiceId: text("invoice_id").notNull(), description: text("description").notNull(), quantity: numeric("quantity", { precision: 12, scale: 2 }).notNull().default("1"), unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull().default("0"), vatRate: numeric("vat_rate", { precision: 5, scale: 2 }).notNull().default("16"), lineSubtotal: numeric("line_subtotal", { precision: 12, scale: 2 }).notNull().default("0"), lineVat: numeric("line_vat", { precision: 12, scale: 2 }).notNull().default("0"), lineTotal: numeric("line_total", { precision: 12, scale: 2 }).notNull().default("0") });
export const jobPostings = pgTable("job_postings", { id: text("id").primaryKey(), title: text("title").notNull(), department: text("department").notNull().default("General"), location: text("location").notNull().default("Nairobi, Kenya"), employmentType: text("employment_type").notNull().default("Full-Time"), summary: text("summary").notNull().default(""), description: text("description").notNull(), requirements: text("requirements").notNull().default(""), applyEmail: text("apply_email").notNull().default("eugene.karewa@zollani.co.ke"), status: text("status").notNull().default("draft"), sortOrder: integer("sort_order").notNull().default(0), createdAt: timestamp("created_at").notNull().defaultNow(), updatedAt: timestamp("updated_at").notNull().defaultNow() });
export const jobApplications = pgTable("job_applications", { id: text("id").primaryKey(), jobId: text("job_id").notNull(), applicantName: text("applicant_name").notNull(), email: text("email").notNull(), phone: text("phone").notNull().default(""), coverMessage: text("cover_message").notNull().default(""), resumeUrl: text("resume_url").notNull().default(""), status: text("status").notNull().default("new"), createdAt: timestamp("created_at").notNull().defaultNow() });
