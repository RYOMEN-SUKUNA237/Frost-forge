import { db } from "./index.js";
import { products, portfolioProjects, projectProducts, orders, orderItems, adminUsers, contactInquiries, testimonials, siteSettings } from "./schema.js";

async function seed() {
  console.log("Seeding database...");
  
  // Clear existing in correct order (respect foreign keys)
  await db.delete(orderItems);
  await db.delete(projectProducts);
  await db.delete(orders);
  await db.delete(products);
  await db.delete(portfolioProjects);
  await db.delete(adminUsers);
  await db.delete(contactInquiries);
  await db.delete(testimonials);
  await db.delete(siteSettings);

  // Admin users (password: "admin123" — in prod use bcrypt)
  await db.insert(adminUsers).values({
    username: "admin",
    passwordHash: "admin123", // In production, hash with bcrypt
    displayName: "System Admin",
    role: "superadmin",
    createdAt: new Date().toISOString(),
  });

  // 30 Products

  const p1 = await db.insert(products).values({
    name: "Arctic Commercial Elite 100",
    category: "Commercial",
    description: "Premium Commercial cooling solution with advanced temperature control and elegant design.",
    price: 2150,
    stock: 11,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "16 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-commercial.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p2 = await db.insert(products).values({
    name: "Glacial Deep Max 200",
    category: "Deep Freezers",
    description: "Premium Deep Freezers cooling solution with advanced temperature control and elegant design.",
    price: 2300,
    stock: 12,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "17 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-deep-freezer.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p3 = await db.insert(products).values({
    name: "Polar Wine Mini 300",
    category: "Wine Cellars",
    description: "Premium Wine Cellars cooling solution with advanced temperature control and elegant design.",
    price: 2450,
    stock: 13,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "18 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-wine-cellar.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p4 = await db.insert(products).values({
    name: "Crystal Residential Classic 400",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 2600,
    stock: 14,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "19 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-undercounter.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p5 = await db.insert(products).values({
    name: "Vault Residential Signature 500",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 2750,
    stock: 10,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "20 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-residential.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p6 = await db.insert(products).values({
    name: "Obsidian Commercial Pro 600",
    category: "Commercial",
    description: "Premium Commercial cooling solution with advanced temperature control and elegant design.",
    price: 2900,
    stock: 11,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "21 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-commercial.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p7 = await db.insert(products).values({
    name: "Arctic Deep Elite 700",
    category: "Deep Freezers",
    description: "Premium Deep Freezers cooling solution with advanced temperature control and elegant design.",
    price: 3050,
    stock: 12,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "22 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-deep-freezer.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p8 = await db.insert(products).values({
    name: "Glacial Wine Max 800",
    category: "Wine Cellars",
    description: "Premium Wine Cellars cooling solution with advanced temperature control and elegant design.",
    price: 3200,
    stock: 13,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "23 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-wine-cellar.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p9 = await db.insert(products).values({
    name: "Polar Residential Mini 900",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 3350,
    stock: 14,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "24 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-undercounter.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p10 = await db.insert(products).values({
    name: "Crystal Residential Classic 1000",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 3500,
    stock: 10,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "15 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-residential.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p11 = await db.insert(products).values({
    name: "Vault Commercial Signature 1100",
    category: "Commercial",
    description: "Premium Commercial cooling solution with advanced temperature control and elegant design.",
    price: 3650,
    stock: 11,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "16 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-commercial.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p12 = await db.insert(products).values({
    name: "Obsidian Deep Pro 1200",
    category: "Deep Freezers",
    description: "Premium Deep Freezers cooling solution with advanced temperature control and elegant design.",
    price: 3800,
    stock: 12,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "17 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-deep-freezer.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p13 = await db.insert(products).values({
    name: "Arctic Wine Elite 1300",
    category: "Wine Cellars",
    description: "Premium Wine Cellars cooling solution with advanced temperature control and elegant design.",
    price: 3950,
    stock: 13,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "18 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-wine-cellar.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p14 = await db.insert(products).values({
    name: "Glacial Residential Max 1400",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 4100,
    stock: 14,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "19 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-undercounter.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p15 = await db.insert(products).values({
    name: "Polar Residential Mini 1500",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 4250,
    stock: 10,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "20 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-residential.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p16 = await db.insert(products).values({
    name: "Crystal Commercial Classic 1600",
    category: "Commercial",
    description: "Premium Commercial cooling solution with advanced temperature control and elegant design.",
    price: 4400,
    stock: 11,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "21 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-commercial.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p17 = await db.insert(products).values({
    name: "Vault Deep Signature 1700",
    category: "Deep Freezers",
    description: "Premium Deep Freezers cooling solution with advanced temperature control and elegant design.",
    price: 4550,
    stock: 12,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "22 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-deep-freezer.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p18 = await db.insert(products).values({
    name: "Obsidian Wine Pro 1800",
    category: "Wine Cellars",
    description: "Premium Wine Cellars cooling solution with advanced temperature control and elegant design.",
    price: 4700,
    stock: 13,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "23 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-wine-cellar.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p19 = await db.insert(products).values({
    name: "Arctic Residential Elite 1900",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 4850,
    stock: 14,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "24 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-undercounter.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p20 = await db.insert(products).values({
    name: "Glacial Residential Max 2000",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 5000,
    stock: 10,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "15 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-residential.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p21 = await db.insert(products).values({
    name: "Polar Commercial Mini 2100",
    category: "Commercial",
    description: "Premium Commercial cooling solution with advanced temperature control and elegant design.",
    price: 5150,
    stock: 11,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "16 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-commercial.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p22 = await db.insert(products).values({
    name: "Crystal Deep Classic 2200",
    category: "Deep Freezers",
    description: "Premium Deep Freezers cooling solution with advanced temperature control and elegant design.",
    price: 5300,
    stock: 12,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "17 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-deep-freezer.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p23 = await db.insert(products).values({
    name: "Vault Wine Signature 2300",
    category: "Wine Cellars",
    description: "Premium Wine Cellars cooling solution with advanced temperature control and elegant design.",
    price: 5450,
    stock: 13,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "18 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-wine-cellar.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p24 = await db.insert(products).values({
    name: "Obsidian Residential Pro 2400",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 5600,
    stock: 14,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "19 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-undercounter.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p25 = await db.insert(products).values({
    name: "Arctic Residential Elite 2500",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 5750,
    stock: 10,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "20 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-residential.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p26 = await db.insert(products).values({
    name: "Glacial Commercial Max 2600",
    category: "Commercial",
    description: "Premium Commercial cooling solution with advanced temperature control and elegant design.",
    price: 5900,
    stock: 11,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "21 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-commercial.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p27 = await db.insert(products).values({
    name: "Polar Deep Mini 2700",
    category: "Deep Freezers",
    description: "Premium Deep Freezers cooling solution with advanced temperature control and elegant design.",
    price: 6050,
    stock: 12,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "22 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-deep-freezer.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p28 = await db.insert(products).values({
    name: "Crystal Wine Classic 2800",
    category: "Wine Cellars",
    description: "Premium Wine Cellars cooling solution with advanced temperature control and elegant design.",
    price: 6200,
    stock: 13,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "23 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-wine-cellar.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p29 = await db.insert(products).values({
    name: "Vault Residential Signature 2900",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 6350,
    stock: 14,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "24 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-undercounter.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p30 = await db.insert(products).values({
    name: "Obsidian Residential Pro 3000",
    category: "Residential",
    description: "Premium Residential cooling solution with advanced temperature control and elegant design.",
    price: 6500,
    stock: 10,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "15 cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/product-residential.png",
    createdAt: new Date().toISOString(),
  }).returning();


  // Portfolio Projects
  const proj1 = await db.insert(portfolioProjects).values({
    title: "The Glasshaus Penthouse",
    description: "A luxury high-rise penthouse featuring a fully integrated Obsidian cooling suite.",
    clientType: "Residential",
    clientName: "Private Client — Manhattan, NY",
    completedAt: "2025-10-15",
    imageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/project-penthouse.png",
    featured: 1,
    status: "active",
  }).returning();

  const proj2 = await db.insert(portfolioProjects).values({
    title: "Vino & Vine Private Club",
    description: "Extensive climate-controlled wine wall spanning 15 feet.",
    clientType: "Commercial",
    clientName: "Vino & Vine — Napa Valley, CA",
    completedAt: "2026-02-20",
    imageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/project-wine-club.png",
    featured: 1,
    status: "active",
  }).returning();

  const proj3 = await db.insert(portfolioProjects).values({
    title: "Azure Bistro Kitchen",
    description: "Complete commercial kitchen refrigeration overhaul.",
    clientType: "Commercial",
    clientName: "Azure Bistro — Chicago, IL",
    completedAt: "2026-04-05",
    imageUrl: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/project-restaurant.png",
    featured: 1,
    status: "active",
  }).returning();

  // Project-Product Links
  await db.insert(projectProducts).values({ projectId: proj1[0].id, productId: p1[0].id });
  await db.insert(projectProducts).values({ projectId: proj2[0].id, productId: p4[0].id });
  await db.insert(projectProducts).values({ projectId: proj3[0].id, productId: p2[0].id });

  // Orders
  const ord1 = await db.insert(orders).values({
    customerName: "James Whitfield",
    customerEmail: "j.whitfield@example.com",
    totalAmount: 8999,
    status: "delivered",
    createdAt: "2026-04-10T10:00:00Z",
  }).returning();

  // Order Items
  await db.insert(orderItems).values({ orderId: ord1[0].id, productId: p1[0].id, quantity: 1, unitPrice: 8999 });

  // Contact Inquiries
  await db.insert(contactInquiries).values({
    name: "Elena Rodriguez",
    email: "elena@archstudio.com",
    subject: "Custom Wine Wall Quote",
    message: "We are designing a luxury residence.",
    status: "new",
    createdAt: "2026-05-17T16:45:00Z",
  });

  // Testimonials
  await db.insert(testimonials).values({
    clientName: "Victoria Ashford",
    clientTitle: "Interior Designer",
    content: "Frost & Forge transformed our client's kitchen into a masterpiece.",
    rating: 5,
    featured: 1,
    status: "active",
    createdAt: "2026-03-15T00:00:00Z",
  });

  // Site Settings
  const settings = [
    { key: "site_name", value: "Frost & Forge" },
    { key: "site_tagline", value: "Premium Refrigeration & Cooling Systems" },
    { key: "contact_email", value: "info@frostandforge.com" },
    { key: "contact_phone", value: "+1 (800) 555-COOL" },
    { key: "contact_address", value: "1200 Arctic Boulevard, Suite 400, New York, NY 10001" },
    { key: "hero_heading", value: "Precision Cooling.\nUncompromising Luxury." },
    { key: "hero_subheading", value: "Architectural-grade refrigeration for elite homes and commercial pursuits. Built to preserve, designed to inspire." },
    { key: "hero_image", value: "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/hero.png" }
  ];

  for (const s of settings) {
    await db.insert(siteSettings).values({
      key: s.key,
      value: s.value,
      updatedAt: new Date().toISOString(),
    });
  }

  console.log("Database seeded successfully!");
  process.exit(0);
}

seed().catch((e) => {
  console.error("Seed failed:", e);
  process.exit(1);
});
