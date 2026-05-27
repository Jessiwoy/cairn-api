import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";

import { PrismaClient } from "../generated/prisma/client";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("DATABASE_URL is required to run the seed");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: DATABASE_URL,
  }),
});

const categories = [
  { name: "Hiking", slug: "hiking" },
  { name: "Camping", slug: "camping" },
  { name: "Trekking", slug: "trekking" },
  { name: "Bushcraft", slug: "bushcraft" },
  { name: "Apparel", slug: "apparel" },
  { name: "Footwear", slug: "footwear" },
  { name: "Packs", slug: "packs" },
  { name: "Gear", slug: "gear" },
  { name: "Accessories", slug: "accessories" },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  const [gear, packs, footwear, apparel] = await Promise.all([
    prisma.category.findUniqueOrThrow({ where: { slug: "gear" } }),
    prisma.category.findUniqueOrThrow({ where: { slug: "packs" } }),
    prisma.category.findUniqueOrThrow({ where: { slug: "footwear" } }),
    prisma.category.findUniqueOrThrow({ where: { slug: "apparel" } }),
  ]);

  await prisma.product.upsert({
    where: { slug: "summitforge-titanium-cook-set" },
    update: {},
    create: {
      name: "SummitForge Titanium Cook Set",
      slug: "summitforge-titanium-cook-set",
      brand: "CAIRN",
      description:
        "Compact titanium cook set for fast alpine meals and lightweight camp systems.",
      price: "149.00",
      compareAtPrice: "179.00",
      stockStatus: "in_stock",
      featured: true,
      images: ["/products/summitforge-titanium-cook-set-01.jpg"],
      tags: ["camp-kitchen", "lightweight", "titanium"],
      categoryId: gear.id,
      variants: {
        create: [
          {
            sku: "CRN-GEA-SUM-TI-900",
            size: "900ml",
            color: "Titanium",
            stock: 18,
          },
        ],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "trailmark-45l-expedition-pack" },
    update: {},
    create: {
      name: "Trailmark 45L Expedition Pack",
      slug: "trailmark-45l-expedition-pack",
      brand: "CAIRN",
      description:
        "Structured 45L pack built for multi-day trekking with stable load transfer.",
      price: "289.00",
      stockStatus: "in_stock",
      featured: true,
      images: ["/products/trailmark-45l-expedition-pack-01.jpg"],
      tags: ["trekking", "multi-day", "load-bearing"],
      categoryId: packs.id,
      variants: {
        create: [
          {
            sku: "CRN-PAC-TRM-45-S",
            size: "S/M",
            color: "Alpine Green",
            stock: 9,
          },
          {
            sku: "CRN-PAC-TRM-45-L",
            size: "L/XL",
            color: "Alpine Green",
            stock: 12,
          },
        ],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "ridgeway-waterproof-hiker" },
    update: {},
    create: {
      name: "Ridgeway Waterproof Hiker",
      slug: "ridgeway-waterproof-hiker",
      brand: "CAIRN",
      description:
        "Waterproof hiking boot with protective rand and confident traction on wet rock.",
      price: "219.00",
      stockStatus: "low_stock",
      featured: false,
      images: ["/products/ridgeway-waterproof-hiker-01.jpg"],
      tags: ["waterproof", "hiking", "footwear"],
      categoryId: footwear.id,
      variants: {
        create: [
          {
            sku: "CRN-FTW-RDG-09",
            size: "9",
            color: "Graphite",
            stock: 4,
          },
          {
            sku: "CRN-FTW-RDG-10",
            size: "10",
            color: "Graphite",
            stock: 5,
          },
        ],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "solace-merino-base-layer" },
    update: {},
    create: {
      name: "Solace Merino Base Layer",
      slug: "solace-merino-base-layer",
      brand: "CAIRN",
      description:
        "Soft merino base layer for cold starts, exposed ridgelines and camp layering.",
      price: "119.00",
      stockStatus: "in_stock",
      featured: false,
      images: ["/products/solace-merino-base-layer-01.jpg"],
      tags: ["merino", "layering", "cold-weather"],
      categoryId: apparel.id,
      variants: {
        create: [
          {
            sku: "CRN-APP-SOL-M",
            size: "M",
            color: "Charcoal",
            stock: 15,
          },
          {
            sku: "CRN-APP-SOL-L",
            size: "L",
            color: "Charcoal",
            stock: 14,
          },
        ],
      },
    },
  });

  const passwordHash = await bcrypt.hash("Admin123!", 12);

  await prisma.user.upsert({
    where: { email: "admin@cairn.local" },
    update: {
      role: "admin",
      passwordHash,
    },
    create: {
      name: "CAIRN Admin",
      email: "admin@cairn.local",
      passwordHash,
      role: "admin",
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
