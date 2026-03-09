import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';

export async function PUT(request: NextRequest) {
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

    // Allowed fields to update
    const allowedFields = [
      'phone',
      'bloodGroup',
      'division',
      'district',
      'upazila',
      'address',
      'availabilityStatus',
    ];

    const updateData: any = {};

    allowedFields.forEach(field => {
      if (body[field] !== undefined) {
        updateData[field] = body[field];
      }
    });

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
        message: 'Donor profile updated successfully',
        user: {
          id: user._id,
          name: user.name,
          studentId: user.studentId,
          email: user.email,
          phone: user.phone,
          bloodGroup: user.bloodGroup,
          division: user.division,
          district: user.district,
          upazila: user.upazila,
          address: user.address,
          availabilityStatus: user.availabilityStatus,
          lastDonationDate: user.lastDonationDate,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Donor update error:', error);
    return NextResponse.json(
      { error: error.message || 'Error updating donor profile' },
      { status: 500 }
    );
  }
}
