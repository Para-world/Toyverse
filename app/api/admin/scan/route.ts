import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Product from '@/lib/models/product';
import Category from '@/lib/models/category';

export async function GET() {
  try {
    await connectToDatabase();

    const products = await Product.find({});
    const categories = await Category.find({});

    const report: any = {
      timestamp: new Date(),
      totalProducts: products.length,
      totalCategories: categories.length,
      issues: [],
    };

    // Check Products
    products.forEach((p) => {
      // Check images
      if (!p.images || p.images.length === 0) {
        report.issues.push({
          type: 'warning',
          entity: 'Product',
          name: p.name,
          id: p._id,
          message: 'No images uploaded.',
        });
      }

      // Check category reference (String based check)
      const validCategory = categories.some((c) => c.slug === p.category || c.title === p.category);
      if (!validCategory) {
        report.issues.push({
          type: 'error',
          entity: 'Product',
          name: p.name,
          id: p._id,
          message: `Invaild category: ${p.category}`,
        });
      }

      // Check Stock
      if (p.stock <= 5) {
        report.issues.push({
          type: 'info',
          entity: 'Product',
          name: p.name,
          id: p._id,
          message: `Low stock (${p.stock})`,
        });
      }
    });

    // Check Categories
    categories.forEach((c) => {
      // Orphaned categories (naive check)
      const productsInCat = products.filter((p) => p.category === c.slug || p.category === c.title);
      if (productsInCat.length === 0) {
        report.issues.push({
          type: 'info',
          entity: 'Category',
          name: c.title,
          id: c._id,
          message: 'No products in this category.',
        });
      }
    });

    return NextResponse.json(report);
  } catch (error) {
    console.error('Scan failed', error);
    return NextResponse.json({ message: 'Scan failed' }, { status: 500 });
  }
}
