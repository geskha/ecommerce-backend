import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // delete existing products to avoid duplicates if needed, or just add new ones
  // await prisma.product.deleteMany();

  const products = [
    { name: 'Luxury Chronograph Watch', price: 299.99 },
    { name: 'Designer Leather Handbag', price: 450.0 },
    { name: 'Wireless Noise-Canceling Headphones', price: 199.5 },
    { name: 'Smart Home Assistant Hub', price: 89.99 },
    { name: 'Professional DSLR Camera', price: 1200.0 },
    { name: 'Ergonomic Office Chair', price: 250.0 },
    { name: 'Organic Cotton T-Shirt', price: 25.0 },
    { name: 'Slim Fit Denim Jeans', price: 60.0 },
    { name: 'Running Sneakers - Limited Edition', price: 120.0 },
    { name: 'Vintage Polarized Sunglasses', price: 150.0 },
    { name: 'Mechanical Gaming Keyboard', price: 110.0 },
    { name: '4K Ultra HD Monitor', price: 350.0 },
    { name: 'Stainless Steel Water Bottle', price: 35.0 },
    { name: 'Handcrafted Ceramic Mug', price: 18.0 },
    { name: 'Yoga Mat - Eco Friendly', price: 45.0 },
    { name: 'Bluetooth Portable Speaker', price: 75.0 },
    { name: 'Classic Fountain Pen', price: 55.0 },
    { name: 'Leather Notebook Journal', price: 30.0 },
    { name: 'Minimalist Desk Lamp', price: 65.0 },
    { name: 'Gourmet Coffee Beans (1kg)', price: 40.0 },
  ];

  const category = await prisma.category.upsert({
    where: { id: 'general' },
    update: {},
    create: {
      id: 'general',
      name: 'General',
    },
  });

  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        quantity: 50,
        categoryId: category.id,
      },
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
