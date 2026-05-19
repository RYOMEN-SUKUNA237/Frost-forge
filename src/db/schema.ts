import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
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

export const portfolioProjects = sqliteTable("portfolio_projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  clientType: text("client_type").notNull(),
  clientName: text("client_name").notNull().default(""),
  completedAt: text("completed_at").notNull(),
  imageUrl: text("image_url").notNull(),
  featured: integer("featured").notNull().default(0),
  status: text("status").notNull().default("active"),
});

export const projectProducts = sqliteTable("project_products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  projectId: integer("project_id").notNull().references(() => portfolioProjects.id),
  productId: integer("product_id").notNull().references(() => products.id),
});

export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  customerName: text("customer_name").notNull().default(""),
  customerEmail: text("customer_email").notNull().default(""),
  totalAmount: real("total_amount").notNull(),
  status: text("status").notNull().default("pending"), // pending, processing, shipped, delivered, cancelled
  createdAt: text("created_at").notNull(),
});

export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: integer("order_id").notNull().references(() => orders.id),
  productId: integer("product_id").notNull().references(() => products.id),
  quantity: integer("quantity").notNull().default(1),
  unitPrice: real("unit_price").notNull(),
});

export const adminUsers = sqliteTable("admin_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  displayName: text("display_name").notNull().default("Admin"),
  role: text("role").notNull().default("admin"), // admin, superadmin
  createdAt: text("created_at").notNull(),
  lastLogin: text("last_login"),
});

export const contactInquiries = sqliteTable("contact_inquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").default(""),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"), // new, read, replied, archived
  createdAt: text("created_at").notNull(),
});

export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clientName: text("client_name").notNull(),
  clientTitle: text("client_title").notNull().default(""),
  content: text("content").notNull(),
  rating: integer("rating").notNull().default(5),
  featured: integer("featured").notNull().default(0),
  status: text("status").notNull().default("active"),
  createdAt: text("created_at").notNull(),
});

export const siteSettings = sqliteTable("site_settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: text("updated_at").notNull(),
});
