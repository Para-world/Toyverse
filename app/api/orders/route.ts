import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Order from '@/lib/models/order';
import { orderSchema } from '@/lib/validations/order';
import { z } from 'zod';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Validate input
    const validatedData = orderSchema.parse(body);
    
    await connectToDatabase();

    const order = await Order.create(validatedData as any);

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: (error as any).errors },
        { status: 400 }
      );
    }
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');

    await connectToDatabase();

    let query = {};
    if (userId) {
      query = { user: userId };
    }

    const orders = await Order.find(query).populate('items.product').sort({ createdAt: -1 });
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Fetch orders error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}
