const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding (JS)...');

  try {
    // Optional: Clean up
    // await prisma.product.deleteMany();
    
    console.log('Prisma keys:', Object.keys(prisma));
    console.log('Product model:', prisma.product);

    const products = [
      { name: 'Luxury Chronograph Watch', price: 299.99 },
      { name: 'Designer Leather Handbag', price: 450.00 },
      { name: 'Wireless Noise-Canceling Headphones', price: 199.50 },
      { name: 'Smart Home Assistant Hub', price: 89.99 },
      { name: 'Professional DSLR Camera', price: 1200.00 },
      { name: 'Ergonomic Office Chair', price: 250.00 },
      { name: 'Organic Cotton T-Shirt', price: 25.00 },
      { name: 'Slim Fit Denim Jeans', price: 60.00 },
      { name: 'Running Sneakers - Limited Edition', price: 120.00 },
      { name: 'Vintage Polarized Sunglasses', price: 150.00 },
      { name: 'Mechanical Gaming Keyboard', price: 110.00 },
      { name: '4K Ultra HD Monitor', price: 350.00 },
      { name: 'Stainless Steel Water Bottle', price: 35.00 },
      { name: 'Handcrafted Ceramic Mug', price: 18.00 },
      { name: 'Yoga Mat - Eco Friendly', price: 45.00 },
      { name: 'Bluetooth Portable Speaker', price: 75.00 },
      { name: 'Classic Fountain Pen', price: 55.00 },
      { name: 'Leather Notebook Journal', price: 30.00 },
      { name: 'Minimalist Desk Lamp', price: 65.00 },
      { name: 'Gourmet Coffee Beans (1kg)', price: 40.00 },
    ];

    for (const product of products) {
      await prisma.product.create({
        data: product,
      });
    }

    console.log('Seeding finished successfully.');
  } catch (e) {
    console.error('Error seeding:', e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
