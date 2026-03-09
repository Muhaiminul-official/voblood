import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const userRole = request.headers.get('x-user-role');

    if (userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const role = searchParams.get('role') || 'donor';
    const search = searchParams.get('search');

    const skip = (page - 1) * limit;
    const filter: any = { role };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(filter)
      .select('-password')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(filter);

    return NextResponse.json(
      {
        users: users.map(user => ({
          id: user._id,
          name: user.name,
          studentId: user.studentId,
          email: user.email,
          phone: user.phone,
          bloodGroup: user.bloodGroup,
          division: user.division,
          district: user.district,
          availabilityStatus: user.availabilityStatus,
          role: user.role,
          lastDonationDate: user.lastDonationDate,
          createdAt: user.createdAt,
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Admin get users error:', error);
    return NextResponse.json(
      { error: error.message || 'Error fetching users' },
      { status: 500 }
    );
  }
}
