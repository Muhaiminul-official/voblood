import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { hashPassword, generateToken, setAuthCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const {
      name,
      studentId,
      email,
      password,
      phone,
      bloodGroup,
      dateOfBirth,
      division,
      district,
      upazila,
      address,
    } = body;

    // Validation
    if (
      !name ||
      !studentId ||
      !email ||
      !password ||
      !phone ||
      !bloodGroup ||
      !dateOfBirth ||
      !division ||
      !district ||
      !address
    ) {
      return NextResponse.json(
        { error: 'Please provide all required fields' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { studentId }],
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email or student ID already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await User.create({
      name,
      studentId,
      email,
      password: hashedPassword,
      phone,
      bloodGroup,
      dateOfBirth,
      division,
      district,
      upazila,
      address,
      availabilityStatus: 'Available',
      role: 'donor',
    });

    // Generate token
    const token = generateToken(user._id.toString(), user.email, user.role);

    // Set auth cookie
    const response = NextResponse.json(
      {
        message: 'User registered successfully',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          studentId: user.studentId,
          bloodGroup: user.bloodGroup,
          role: user.role,
        },
      },
      { status: 201 }
    );

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error: any) {
    console.error('Register error:', error);
    return NextResponse.json(
      { error: error.message || 'Error registering user' },
      { status: 500 }
    );
  }
}
