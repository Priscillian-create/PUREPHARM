import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { categoryGroups, products } from "../lib/data";
import { slugify } from "../lib/utils";

const prisma = new PrismaClient();

async function main() {
  const supplier = await prisma.supplier.upsert({
    where: { id: "seed-supplier" },
    update: {},
    create: {
      id: "seed-supplier",
      name: "Purela Approved Supply Network",
      contactName: "Supply Desk",
      email: "supply@purelapharmacy.com",
      phone: "+1-555-0130"
    }
  });

  const users = [
    { email: "customer@purela.test", name: "Purela Customer", role: Role.CUSTOMER, password: "PurelaPass123!" },
    { email: "pharmacist@purela.test", name: "Licensed Pharmacist", role: Role.PHARMACIST, password: "PurelaPass123!" },
    { email: "admin@purela.test", name: "Purela Admin", role: Role.ADMIN, password: "PurelaPass123!" },
    { email: "priscillia@gmail.com", name: "Priscillia Akuoma", role: Role.ADMIN, password: "akuoma123456" },
    { email: "superadmin@purela.test", name: "Purela Super Admin", role: Role.SUPER_ADMIN, password: "PurelaPass123!" }
  ];

  for (const user of users) {
    const passwordHash = await bcrypt.hash(user.password, 12);
    await prisma.user.upsert({
      where: { email: user.email },
      update: { name: user.name, role: user.role, passwordHash },
      create: {
        email: user.email,
        name: user.name,
        role: user.role,
        passwordHash,
        emailVerified: new Date(),
        referralCode: `${user.role}-${user.email}`
      }
    });
  }

  for (const group of categoryGroups) {
    const parent = await prisma.category.upsert({
      where: { slug: slugify(group.name) },
      update: {},
      create: { name: group.name, slug: slugify(group.name) }
    });

    for (const subcategory of group.subcategories) {
      await prisma.category.upsert({
        where: { slug: slugify(subcategory) },
        update: { parentId: parent.id },
        create: { name: subcategory, slug: slugify(subcategory), parentId: parent.id }
      });
    }
  }

  for (const product of products) {
    const category = await prisma.category.findUniqueOrThrow({ where: { slug: slugify(product.category) } });
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: {
        name: product.name,
        genericName: product.genericName,
        brandName: product.brandName,
        description: product.description,
        images: [product.image],
        sku: product.sku,
        barcode: product.barcode,
        categoryId: category.id,
        supplierId: supplier.id,
        manufacturer: product.manufacturer,
        batchNumber: product.batchNumber,
        expiryDate: new Date(product.expiryDate),
        stockQuantity: product.stockQuantity,
        sellingPrice: product.sellingPrice,
        discountPrice: product.discountPrice,
        prescriptionRequired: product.prescriptionRequired,
        dosageInformation: product.dosageInformation,
        sideEffects: product.sideEffects,
        storageInformation: product.storageInformation
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
