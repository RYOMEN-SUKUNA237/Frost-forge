import express from "express";
import path from "path";

import { db } from "./src/db/index.js";
import { products, portfolioProjects, projectProducts, orders, orderItems, adminUsers, contactInquiries, testimonials, siteSettings } from "./src/db/schema.js";
import { eq, like, and, sql, desc, asc } from "drizzle-orm";


  const app = express();
  

  app.use(express.json());

  // ======================== HEALTH ========================
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // ======================== PRODUCTS ========================
  app.get("/api/products", async (req, res) => {
    try {
      const { category, featured, status } = req.query;
      let query = db.select().from(products);
      
      const conditions: any[] = [];
      if (category && category !== "All") conditions.push(eq(products.category, category as string));
      if (featured) conditions.push(eq(products.featured, parseInt(featured as string)));
      if (status) conditions.push(eq(products.status, status as string));
      
      const result = conditions.length > 0
        ? await query.where(and(...conditions))
        : await query;
      
      res.json(result);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await db.select().from(products).where(eq(products.id, parseInt(req.params.id)));
      if (product.length === 0) return res.status(404).json({ error: "Not found" });
      res.json(product[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const result = await db.insert(products).values({
        ...req.body,
        createdAt: new Date().toISOString(),
      }).returning();
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const result = await db.update(products)
        .set(req.body)
        .where(eq(products.id, parseInt(req.params.id)))
        .returning();
      if (result.length === 0) return res.status(404).json({ error: "Not found" });
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      // Delete related project-product links first
      await db.delete(projectProducts).where(eq(projectProducts.productId, parseInt(req.params.id)));
      await db.delete(orderItems).where(eq(orderItems.productId, parseInt(req.params.id)));
      const result = await db.delete(products).where(eq(products.id, parseInt(req.params.id))).returning();
      if (result.length === 0) return res.status(404).json({ error: "Not found" });
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  // ======================== PORTFOLIO ========================
  app.get("/api/portfolio", async (req, res) => {
    try {
      const { featured, status } = req.query;
      const conditions: any[] = [];
      if (featured) conditions.push(eq(portfolioProjects.featured, parseInt(featured as string)));
      if (status) conditions.push(eq(portfolioProjects.status, status as string));

      const result = conditions.length > 0
        ? await db.select().from(portfolioProjects).where(and(...conditions))
        : await db.select().from(portfolioProjects);
      res.json(result);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.get("/api/portfolio/:id", async (req, res) => {
    try {
      const project = await db.select().from(portfolioProjects).where(eq(portfolioProjects.id, parseInt(req.params.id)));
      if (project.length === 0) return res.status(404).json({ error: "Not found" });
      
      const relatedProducts = await db
        .select({ product: products })
        .from(projectProducts)
        .where(eq(projectProducts.projectId, parseInt(req.params.id)))
        .innerJoin(products, eq(projectProducts.productId, products.id));

      res.json({
        ...project[0],
        products: relatedProducts.map((rp) => rp.product),
      });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.post("/api/portfolio", async (req, res) => {
    try {
      const result = await db.insert(portfolioProjects).values(req.body).returning();
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.put("/api/portfolio/:id", async (req, res) => {
    try {
      const result = await db.update(portfolioProjects)
        .set(req.body)
        .where(eq(portfolioProjects.id, parseInt(req.params.id)))
        .returning();
      if (result.length === 0) return res.status(404).json({ error: "Not found" });
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.delete("/api/portfolio/:id", async (req, res) => {
    try {
      await db.delete(projectProducts).where(eq(projectProducts.projectId, parseInt(req.params.id)));
      const result = await db.delete(portfolioProjects).where(eq(portfolioProjects.id, parseInt(req.params.id))).returning();
      if (result.length === 0) return res.status(404).json({ error: "Not found" });
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  // ======================== ORDERS ========================
  app.get("/api/orders", async (_req, res) => {
    try {
      const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
      res.json(allOrders);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await db.select().from(orders).where(eq(orders.id, parseInt(req.params.id)));
      if (order.length === 0) return res.status(404).json({ error: "Not found" });

      const items = await db
        .select({ item: orderItems, product: products })
        .from(orderItems)
        .where(eq(orderItems.orderId, parseInt(req.params.id)))
        .innerJoin(products, eq(orderItems.productId, products.id));

      res.json({
        ...order[0],
        items: items.map(i => ({ ...i.item, product: i.product })),
      });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.put("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      const result = await db.update(orders)
        .set({ status })
        .where(eq(orders.id, parseInt(req.params.id)))
        .returning();
      if (result.length === 0) return res.status(404).json({ error: "Not found" });
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  // ======================== STATS ========================
  app.get("/api/stats", async (_req, res) => {
    try {
      const [orderRes] = await db.select({
        totalValue: sql`COALESCE(SUM(${orders.totalAmount}), 0)`,
        count: sql`COUNT(${orders.id})`,
      }).from(orders);

      const [stockRes] = await db.select({
        totalStock: sql`COALESCE(SUM(${products.stock}), 0)`,
        productCount: sql`COUNT(${products.id})`,
      }).from(products);

      const [inquiryRes] = await db.select({
        total: sql`COUNT(${contactInquiries.id})`,
        newCount: sql`SUM(CASE WHEN ${contactInquiries.status} = 'new' THEN 1 ELSE 0 END)`,
      }).from(contactInquiries);

      const [projectRes] = await db.select({
        count: sql`COUNT(${portfolioProjects.id})`,
      }).from(portfolioProjects);

      const recentOrders = await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(5);

      res.json({
        revenue: orderRes?.totalValue ?? 0,
        ordersCount: orderRes?.count ?? 0,
        unitsInStock: stockRes?.totalStock ?? 0,
        productCount: stockRes?.productCount ?? 0,
        inquiryCount: inquiryRes?.total ?? 0,
        newInquiries: inquiryRes?.newCount ?? 0,
        projectCount: projectRes?.count ?? 0,
        recentOrders,
      });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  // ======================== ADMIN AUTH ========================
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
      if (user.length === 0 || user[0].passwordHash !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      // Update last login
      await db.update(adminUsers).set({ lastLogin: new Date().toISOString() }).where(eq(adminUsers.id, user[0].id));
      res.json({ success: true, user: { id: user[0].id, username: user[0].username, displayName: user[0].displayName, role: user[0].role } });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  // ======================== CONTACT INQUIRIES ========================
  app.get("/api/inquiries", async (_req, res) => {
    try {
      const result = await db.select().from(contactInquiries).orderBy(desc(contactInquiries.createdAt));
      res.json(result);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.post("/api/inquiries", async (req, res) => {
    try {
      const result = await db.insert(contactInquiries).values({
        ...req.body,
        createdAt: new Date().toISOString(),
      }).returning();
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.put("/api/inquiries/:id/status", async (req, res) => {
    try {
      const result = await db.update(contactInquiries)
        .set({ status: req.body.status })
        .where(eq(contactInquiries.id, parseInt(req.params.id)))
        .returning();
      if (result.length === 0) return res.status(404).json({ error: "Not found" });
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.delete("/api/inquiries/:id", async (req, res) => {
    try {
      await db.delete(contactInquiries).where(eq(contactInquiries.id, parseInt(req.params.id)));
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  // ======================== TESTIMONIALS ========================
  app.get("/api/testimonials", async (req, res) => {
    try {
      const { featured } = req.query;
      const result = featured
        ? await db.select().from(testimonials).where(eq(testimonials.featured, parseInt(featured as string)))
        : await db.select().from(testimonials);
      res.json(result);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.post("/api/testimonials", async (req, res) => {
    try {
      const result = await db.insert(testimonials).values({
        ...req.body,
        createdAt: new Date().toISOString(),
      }).returning();
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.put("/api/testimonials/:id", async (req, res) => {
    try {
      const result = await db.update(testimonials)
        .set(req.body)
        .where(eq(testimonials.id, parseInt(req.params.id)))
        .returning();
      if (result.length === 0) return res.status(404).json({ error: "Not found" });
      res.json(result[0]);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.delete("/api/testimonials/:id", async (req, res) => {
    try {
      await db.delete(testimonials).where(eq(testimonials.id, parseInt(req.params.id)));
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  // ======================== SITE SETTINGS ========================
  app.get("/api/settings", async (_req, res) => {
    try {
      const all = await db.select().from(siteSettings);
      const obj: Record<string, string> = {};
      all.forEach(s => { obj[s.key] = s.value; });
      res.json(obj);
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  app.put("/api/settings", async (req, res) => {
    try {
      const entries = Object.entries(req.body) as [string, string][];
      for (const [key, value] of entries) {
        const exists = await db.select().from(siteSettings).where(eq(siteSettings.key, key));
        if (exists.length > 0) {
          await db.update(siteSettings).set({ value, updatedAt: new Date().toISOString() }).where(eq(siteSettings.key, key));
        } else {
          await db.insert(siteSettings).values({ key, value, updatedAt: new Date().toISOString() });
        }
      }
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: String(e) });
    }
  });

  
  // ======================== VITE / STATIC / VERCEL ========================
  if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
    import("vite").then(({ createServer: createViteServer }) => {
      createViteServer({
        server: { 
          middlewareMode: true,
          hmr: { port: 24680 }
        },
        appType: "spa",
      }).then(vite => {
        app.use(vite.middlewares);
        app.listen(3006, "0.0.0.0", () => {
          console.log(`🧊 Frost & Forge dev server running on http://0.0.0.0:3006`);
        });
      });
    });
  } else if (!process.env.VERCEL) {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3006;
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🧊 Frost & Forge server running on http://0.0.0.0:${PORT}`);
    });
  }

  export default app;
