import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        user: {
          id: user._id,
          name: user.name,
          studentId: user.studentId,
          email: user.email,
          phone: user.phone,
          bloodGroup: user.bloodGroup,
          dateOfBirth: user.dateOfBirth,
          division: user.division,
          district: user.district,
          upazila: user.upazila,
          address: user.address,
          lastDonationDate: user.lastDonationDate,
          availabilityStatus: user.availabilityStatus,
          role: user.role,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Profile error:', error);
    return NextResponse.json(
      { error: error.message || 'Error fetching profile' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const updateData = {
      ...body,
    };

    // Remove sensitive fields from update
    delete updateData.password;
    delete updateData.email;
    delete updateData.studentId;
    delete updateData.role;

    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: 'Profile updated successfully',
        user: {
          id: user._id,
          name: user.name,
          studentId: user.studentId,
          email: user.email,
          phone: user.phone,
          bloodGroup: user.bloodGroup,
          dateOfBirth: user.dateOfBirth,
          division: user.division,
          district: user.district,
          upazila: user.upazila,
          address: user.address,
          lastDonationDate: user.lastDonationDate,
          availabilityStatus: user.availabilityStatus,
          role: user.role,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Profile update error:', error);
    return NextResponse.json(
      { error: error.message || 'Error updating profile' },
      { status: 500 }
    );
  }
}
