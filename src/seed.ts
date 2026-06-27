import bcrypt from 'bcryptjs';
import { connectDatabase } from './config/database';
import { Category } from './models/Category.model';
import { Product } from './models/Product.model';
import { Inventory } from './models/Inventory.model';
import { Coupon } from './models/Coupon.model';
import { AdminUser } from './models/AdminUser.model';
async function seed() {
  await connectDatabase();
  const cat = await Category.findOneAndUpdate(
    { slug: 'mutton' },
    {
      name: 'Mutton',
      slug: 'mutton',
      description: 'Fresh mutton products',
      sortOrder: 1,
      isActive: true,
    },
    { upsert: true, new: true },
  );
  const products = [
    {
      name: 'Mutton Curry Cut With Bone',
      slug: 'mutton-curry-cut-with-bone',
      categoryId: cat._id,
      description: 'Fresh curry cut pieces with bone.',
      images: ['https://images.unsplash.com/photo-1607623814075-e51df1bdc82f'],
      weightVariants: [
        { weight: 500, label: '500g', price: 44900, sku: 'MCCB-500' },
        { weight: 1000, label: '1kg', price: 89900, sku: 'MCCB-1000' },
      ],
      freshnessTags: ['Farm Fresh', 'No Preservatives'],
      isFeatured: true,
      isActive: true,
      tags: ['mutton', 'curry cut'],
    },
    {
      name: 'Boneless Mutton',
      slug: 'boneless-mutton',
      categoryId: cat._id,
      description: 'Tender boneless mutton.',
      images: ['https://images.unsplash.com/photo-1607623814075-e51df1bdc82f'],
      weightVariants: [
        { weight: 500, label: '500g', price: 54900, sku: 'BM-500' },
        { weight: 1000, label: '1kg', price: 109900, sku: 'BM-1000' },
      ],
      freshnessTags: ['Fresh Cut'],
      isFeatured: true,
      isActive: true,
      tags: ['mutton', 'boneless'],
    },
  ];
  for (const p of products) {
    const product: any = await Product.findOneAndUpdate({ slug: p.slug }, p, {
      upsert: true,
      new: true,
    });
    for (const v of p.weightVariants) {
      await Inventory.findOneAndUpdate(
        { sku: v.sku },
        {
          productId: product._id,
          sku: v.sku,
          weight: v.weight,
          availableQty: 100,
          reorderLevel: 10,
        },
        { upsert: true, new: true },
      );
    }
  }
  await Coupon.findOneAndUpdate(
    { code: 'FIRST50' },
    { code: 'FIRST50', type: 'fixed', value: 5000, minOrderValue: 30000, isActive: true },
    { upsert: true },
  );
  const passwordHash = await bcrypt.hash('admin123', 10);
  await AdminUser.findOneAndUpdate(
    { email: 'admin@meatmeets.in' },
    {
      email: 'admin@meatmeets.in',
      passwordHash,
      name: 'MeatMeets Admin',
      role: 'super_admin',
      isActive: true,
    },
    { upsert: true },
  );
  console.log('Seed completed. Admin: admin@meatmeets.in / admin123');
  process.exit(0);
}
seed();
