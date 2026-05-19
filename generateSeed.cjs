const fs = require('fs');

const BASE_URL = "https://ccursgmmkomcbqkvsltp.supabase.co/storage/v1/object/public/frost-forge-assets/images/";

const images = {
  commercial: BASE_URL + "product-commercial.png",
  deep_freezer: BASE_URL + "product-deep-freezer.png",
  residential: BASE_URL + "product-residential.png",
  undercounter: BASE_URL + "product-undercounter.png",
  wine_cellar: BASE_URL + "product-wine-cellar.png",
};

const categories = ["Residential", "Commercial", "Deep Freezers", "Wine Cellars", "Residential"];
const imgs = [images.residential, images.commercial, images.deep_freezer, images.wine_cellar, images.undercounter];
const prefixes = ["Obsidian", "Arctic", "Glacial", "Polar", "Crystal", "Vault"];
const suffixes = ["Pro", "Elite", "Max", "Mini", "Classic", "Signature"];

let productsCode = "";
for (let i = 1; i <= 30; i++) {
  const catIdx = i % 5;
  const name = `${prefixes[i % prefixes.length]} ${categories[catIdx].split(' ')[0]} ${suffixes[i % suffixes.length]} ${i}00`;
  const price = 2000 + (i * 150);
  
  productsCode += `
  const p${i} = await db.insert(products).values({
    name: "${name}",
    category: "${categories[catIdx]}",
    description: "Premium ${categories[catIdx]} cooling solution with advanced temperature control and elegant design.",
    price: ${price},
    stock: ${10 + (i % 5)},
    featured: ${i <= 6 ? 1 : 0},
    status: "active",
    specs: JSON.stringify({
      capacity: "${15 + (i%10)} cu. ft.",
      energyRating: "A++",
      compressor: "Inverter",
    }),
    primaryImageUrl: "${imgs[catIdx]}",
    createdAt: new Date().toISOString(),
  }).returning();
`;
}

const seedContent = `import { db } from "./index.js";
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
${productsCode}

  // Portfolio Projects
  const proj1 = await db.insert(portfolioProjects).values({
    title: "The Glasshaus Penthouse",
    description: "A luxury high-rise penthouse featuring a fully integrated Obsidian cooling suite.",
    clientType: "Residential",
    clientName: "Private Client — Manhattan, NY",
    completedAt: "2025-10-15",
    imageUrl: "${BASE_URL}project-penthouse.png",
    featured: 1,
    status: "active",
  }).returning();

  const proj2 = await db.insert(portfolioProjects).values({
    title: "Vino & Vine Private Club",
    description: "Extensive climate-controlled wine wall spanning 15 feet.",
    clientType: "Commercial",
    clientName: "Vino & Vine — Napa Valley, CA",
    completedAt: "2026-02-20",
    imageUrl: "${BASE_URL}project-wine-club.png",
    featured: 1,
    status: "active",
  }).returning();

  const proj3 = await db.insert(portfolioProjects).values({
    title: "Azure Bistro Kitchen",
    description: "Complete commercial kitchen refrigeration overhaul.",
    clientType: "Commercial",
    clientName: "Azure Bistro — Chicago, IL",
    completedAt: "2026-04-05",
    imageUrl: "${BASE_URL}project-restaurant.png",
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
    { key: "hero_heading", value: "Precision Cooling.\\nUncompromising Luxury." },
    { key: "hero_subheading", value: "Architectural-grade refrigeration for elite homes and commercial pursuits. Built to preserve, designed to inspire." },
    { key: "hero_image", value: "${BASE_URL}hero.png" }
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
`;

fs.writeFileSync('src/db/seed.ts', seedContent);
console.log('Seed file generated');
