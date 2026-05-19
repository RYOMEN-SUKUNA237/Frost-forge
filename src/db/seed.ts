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

  // Products — all with local images
  const p1 = await db.insert(products).values({
    name: 'Obsidian Series Built-in Refrigerator 36"',
    category: "Residential",
    description: "The flagship of our residential line. A fully flush, panel-ready column refrigerator with precision temperature zones, magnetic closure, and whisper-quiet operation. Perfect for luxury kitchen integrations.",
    price: 8999,
    stock: 12,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "22.5 cu. ft.",
      dimensions: '36" W x 84" H x 24" D',
      energyRating: "A+++",
      compressor: "Dual Variable Speed",
      noise: "36 dB",
      zones: "3 Independent Zones",
    }),
    primaryImageUrl: "/images/product-residential.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p2 = await db.insert(products).values({
    name: "Artisan Wine Cellar 150-Bottle",
    category: "Wine Cellars",
    description: "Climate-controlled wine storage with UV-protected glass, dual-zone temperature management, and vibration-dampening technology. Handcrafted beechwood shelving for the discerning collector.",
    price: 4500,
    stock: 5,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "150 Bottles / 15.2 cu. ft.",
      dimensions: '24" W x 80" H x 24" D',
      energyRating: "A++",
      compressor: "Ultra-Quiet Inverter",
      humidity: "50-80% Controlled",
      uvProtection: "Triple-Pane",
    }),
    primaryImageUrl: "/images/product-wine-cellar.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p3 = await db.insert(products).values({
    name: 'Commercial Cold Storage Pro 54"',
    category: "Commercial",
    description: "Industrial-grade cold storage engineered for restaurants, hotels, and commercial food operations. Triple-redundancy compressor system ensures zero downtime even under peak load.",
    price: 13500,
    stock: 2,
    featured: 1,
    status: "active",
    specs: JSON.stringify({
      capacity: "45.8 cu. ft.",
      dimensions: '54" W x 84" H x 32" D',
      energyRating: "Heavy Duty Commercial",
      compressor: "Triple Redundancy Pro",
      tempRange: "-5°F to 40°F",
      certification: "NSF / UL Listed",
    }),
    primaryImageUrl: "/images/product-commercial.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p4 = await db.insert(products).values({
    name: "Arctic Vault Deep Freezer XL",
    category: "Deep Freezers",
    description: "Ultra-low temperature deep freezer for pharmaceutical, laboratory, and premium food preservation. Reaches -40°F with rapid freeze technology and digital monitoring.",
    price: 6200,
    stock: 8,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "28.0 cu. ft.",
      dimensions: '60" W x 36" H x 28" D',
      energyRating: "A+",
      compressor: "Cascade System",
      tempRange: "-40°F to 0°F",
      alarm: "Digital + SMS Alert",
    }),
    primaryImageUrl: "/images/product-deep-freezer.png",
    createdAt: new Date().toISOString(),
  }).returning();

  const p5 = await db.insert(products).values({
    name: "Crystal Bar Undercounter Cooler",
    category: "Residential",
    description: "Sleek undercounter beverage center with frameless glass door, LED lighting, and whisper-quiet operation. The perfect addition to any home bar or entertainment area.",
    price: 2800,
    stock: 15,
    featured: 0,
    status: "active",
    specs: JSON.stringify({
      capacity: "5.5 cu. ft. / 120 Cans",
      dimensions: '24" W x 34" H x 24" D',
      energyRating: "A++",
      compressor: "Inverter",
      shelving: "Adjustable Chrome",
      lighting: "Multi-Color LED",
    }),
    primaryImageUrl: "/images/product-undercounter.png",
    createdAt: new Date().toISOString(),
  }).returning();

  // Portfolio Projects
  const proj1 = await db.insert(portfolioProjects).values({
    title: "The Glasshaus Penthouse",
    description: "A luxury high-rise penthouse featuring a fully integrated Obsidian cooling suite hidden behind custom dark oak cabinetry. Our team engineered a flush-mount solution that eliminated visible hardware while maintaining peak cooling performance across 3 independent zones.",
    clientType: "Residential",
    clientName: "Private Client — Manhattan, NY",
    completedAt: "2025-10-15",
    imageUrl: "/images/project-penthouse.png",
    featured: 1,
    status: "active",
  }).returning();

  const proj2 = await db.insert(portfolioProjects).values({
    title: "Vino & Vine Private Club",
    description: "Extensive climate-controlled wine wall spanning 15 feet to house an exclusive collection of vintage Bordeaux. Custom UV-protected glass panels, humidity management, and ambient lighting create a museum-worthy display that doubles as the club's visual centerpiece.",
    clientType: "Commercial",
    clientName: "Vino & Vine — Napa Valley, CA",
    completedAt: "2026-02-20",
    imageUrl: "/images/project-wine-club.png",
    featured: 1,
    status: "active",
  }).returning();

  const proj3 = await db.insert(portfolioProjects).values({
    title: "Azure Bistro Kitchen",
    description: "Complete commercial kitchen refrigeration overhaul for a Michelin-starred restaurant. Installed 4 Commercial Cold Storage Pro units with centralized monitoring, redundant cooling loops, and HACCP-compliant temperature logging.",
    clientType: "Commercial",
    clientName: "Azure Bistro — Chicago, IL",
    completedAt: "2026-04-05",
    imageUrl: "/images/project-restaurant.png",
    featured: 1,
    status: "active",
  }).returning();

  // Project-Product Links
  await db.insert(projectProducts).values({ projectId: proj1[0].id, productId: p1[0].id });
  await db.insert(projectProducts).values({ projectId: proj2[0].id, productId: p2[0].id });
  await db.insert(projectProducts).values({ projectId: proj3[0].id, productId: p3[0].id });

  // Orders
  const ord1 = await db.insert(orders).values({
    customerName: "James Whitfield",
    customerEmail: "j.whitfield@example.com",
    totalAmount: 8999,
    status: "delivered",
    createdAt: "2026-04-10T10:00:00Z",
  }).returning();

  const ord2 = await db.insert(orders).values({
    customerName: "Sophia Chen",
    customerEmail: "sophia.c@example.com",
    totalAmount: 13500,
    status: "processing",
    createdAt: "2026-05-18T14:30:00Z",
  }).returning();

  const ord3 = await db.insert(orders).values({
    customerName: "Michael Torres",
    customerEmail: "mtorres@luxhomes.com",
    totalAmount: 11799,
    status: "shipped",
    createdAt: "2026-05-15T09:00:00Z",
  }).returning();

  // Order Items
  await db.insert(orderItems).values({ orderId: ord1[0].id, productId: p1[0].id, quantity: 1, unitPrice: 8999 });
  await db.insert(orderItems).values({ orderId: ord2[0].id, productId: p3[0].id, quantity: 1, unitPrice: 13500 });
  await db.insert(orderItems).values({ orderId: ord3[0].id, productId: p1[0].id, quantity: 1, unitPrice: 8999 });
  await db.insert(orderItems).values({ orderId: ord3[0].id, productId: p5[0].id, quantity: 1, unitPrice: 2800 });

  // Contact Inquiries
  await db.insert(contactInquiries).values({
    name: "Elena Rodriguez",
    email: "elena@archstudio.com",
    phone: "+1 (555) 234-5678",
    subject: "Custom Wine Wall Quote",
    message: "We are designing a luxury residence and need a custom 200-bottle wine wall solution. Please send pricing and lead time information.",
    status: "new",
    createdAt: "2026-05-17T16:45:00Z",
  });

  await db.insert(contactInquiries).values({
    name: "David Park",
    email: "dpark@hotelgroup.com",
    phone: "+1 (555) 987-6543",
    subject: "Commercial Kitchen Renovation",
    message: "Our hotel is renovating 3 restaurant kitchens. Interested in your Commercial Cold Storage Pro line. Can we schedule a site visit?",
    status: "read",
    createdAt: "2026-05-16T11:20:00Z",
  });

  // Testimonials
  await db.insert(testimonials).values({
    clientName: "Victoria Ashford",
    clientTitle: "Interior Designer, Ashford & Co.",
    content: "Frost & Forge transformed our client's kitchen into a masterpiece. The seamless integration of their refrigeration columns into our custom cabinetry was flawless. This is the only brand we recommend for high-end residential projects.",
    rating: 5,
    featured: 1,
    status: "active",
    createdAt: "2026-03-15T00:00:00Z",
  });

  await db.insert(testimonials).values({
    clientName: "Marcus Chen",
    clientTitle: "Executive Chef, Azure Bistro",
    content: "Since installing the Commercial Cold Storage Pro units, our kitchen efficiency has improved dramatically. The temperature consistency is exceptional, and the triple-redundancy system gives us complete peace of mind during peak service hours.",
    rating: 5,
    featured: 1,
    status: "active",
    createdAt: "2026-04-20T00:00:00Z",
  });

  await db.insert(testimonials).values({
    clientName: "Isabelle Laurent",
    clientTitle: "Wine Collector",
    content: "The Artisan Wine Cellar is a work of art. My collection of over 120 vintage bottles has never been better preserved. The humidity control and UV protection give me absolute confidence. Worth every penny.",
    rating: 5,
    featured: 1,
    status: "active",
    createdAt: "2026-05-01T00:00:00Z",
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
