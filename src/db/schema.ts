import { pgTable, text, integer, real, serial } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  price: real("price").notNull(),
  stock: integer("stock").notNull().default(0),
  specs: text("specs").notNull(), // JSON string
  primaryImageUrl: text("primary_image_url").notNull(),
  featured: integer("featured").notNull().default(0), // 0 or 1
  status: text("status").notNull().default("active"), // active, draft, archived
  createdAt: text("created_at").notNull().default(""),
});

export const portfolioProjects = pgTable("portfolio_projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  clientType: text("client_type").notNull(),
  clientName: text("client_name").notNull().default(""),
  completedAt: text("completed_at").notNull(),
  imageUrl: text("image_url").notNull(),
  featured: integer("featured").notNull().default(0),
  status: text("status").notNull().default("active"),
});

export const projectProducts = pgTable("project_products", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull().references(() => portfolioProjects.id),
  productId: integer("product_id").notNull().references(() => products.id),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull().default(""),
  customerEmail: text("customer_email").notNull().default(""),
  totalAmount: real("total_amount").notNull(),
  status: text("status").notNull().default("pending"), // pending, processing, shipped, delivered, cancelled
  createdAt: text("created_at").notNull(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id),
  productId: integer("product_id").notNull().references(() => products.id),
  quantity: integer("quantity").notNull().default(1),
  unitPrice: real("unit_price").notNull(),
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  displayName: text("display_name").notNull().default("Admin"),
  role: text("role").notNull().default("admin"), // admin, superadmin
  createdAt: text("created_at").notNull(),
  lastLogin: text("last_login"),
});

export const contactInquiries = pgTable("contact_inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").default(""),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"), // new, read, replied, archived
  createdAt: text("created_at").notNull(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  clientTitle: text("client_title").notNull().default(""),
  content: text("content").notNull(),
  rating: integer("rating").notNull().default(5),
  featured: integer("featured").notNull().default(0),
  status: text("status").notNull().default("active"),
  createdAt: text("created_at").notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: text("updated_at").notNull(),
});
