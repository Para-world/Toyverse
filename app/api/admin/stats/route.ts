import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Product from '@/lib/models/product';
import Category from '@/lib/models/category';

export async function GET() {
  try {
    await connectToDatabase();

    const [productCount, categoryCount, lowStockCount] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Product.countDocuments({ stock: { $lte: 5 } }),
    ]);

    // Calculate total revenue (optional, if orders exist, but for now just mock or 0)
    // const revenue = ... 

    return NextResponse.json({
      productCount,
      categoryCount,
      lowStockCount,
      revenue: 0, // Placeholder
    }, { status: 200 });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { message: 'Error fetching stats' },
      { status: 500 }
    );
  }
}
