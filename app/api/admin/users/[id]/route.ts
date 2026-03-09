import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import BloodRequest from '@/lib/models/BloodRequest';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const userRole = request.headers.get('x-user-role');
    const { id } = await params;

    if (userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Delete user's blood requests too
    await BloodRequest.deleteMany({ createdBy: id });

    await User.findByIdAndDelete(id);

    return NextResponse.json(
      { message: 'User deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Admin delete user error:', error);
    return NextResponse.json(
      { error: error.message || 'Error deleting user' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const userRole = request.headers.get('x-user-role');
    const { id } = await params;

    if (userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { availabilityStatus, role } = body;

    const updateData: any = {};

    if (availabilityStatus && ['Available', 'Not Available'].includes(availabilityStatus)) {
      updateData.availabilityStatus = availabilityStatus;
    }

    if (role && ['donor', 'admin'].includes(role)) {
      updateData.role = role;
    }

    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: 'User updated successfully',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          bloodGroup: user.bloodGroup,
          availabilityStatus: user.availabilityStatus,
          role: user.role,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Admin update user error:', error);
    return NextResponse.json(
      { error: error.message || 'Error updating user' },
      { status: 500 }
    );
  }
}
