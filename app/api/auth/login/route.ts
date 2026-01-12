import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectToDatabase from '@/lib/db';
import User from '@/lib/models/user';
import { loginSchema } from '@/lib/validations/auth';
import { signToken } from '@/lib/auth';
import { z } from 'zod';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate input
    const validatedData = loginSchema.parse(body);

    await connectToDatabase();

    // Find user
    // Explicitly select password since it's excluded by default
    const user = await User.findOne({ email: validatedData.email }).select('+password');

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check password
    const isMatch = await bcrypt.compare(validatedData.password, user.password!);

    if (!isMatch) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Generate token
    const token = signToken({ id: user._id, role: user.role });

    // Remove password from response
    const { password, ...userWithoutPassword } = user.toObject();

    const response = NextResponse.json(
      { message: 'Login successful', user: userWithoutPassword, token },
      { status: 200 }
    );

    // Set cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: (error as any).errors },
        { status: 400 }
      );
    }
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
