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
    const { lastDonationDate, availabilityStatus } = body;

    const updateData: any = {};

    if (lastDonationDate) {
      updateData.lastDonationDate = new Date(lastDonationDate);
      // Set availability to Not Available after donation
      updateData.availabilityStatus = 'Not Available';
    }

    if (availabilityStatus) {
      updateData.availabilityStatus = availabilityStatus;
    }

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

    // Calculate days until next eligible donation
    const today = new Date();
    let daysUntilEligible = 0;

    if (user.lastDonationDate) {
      const daysSinceLastDonation = Math.floor(
        (today.getTime() - user.lastDonationDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      daysUntilEligible = Math.max(0, 90 - daysSinceLastDonation);
    }

    return NextResponse.json(
      {
        message: 'Donation status updated successfully',
        user: {
          id: user._id,
          lastDonationDate: user.lastDonationDate,
          availabilityStatus: user.availabilityStatus,
          daysUntilEligible,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Update donation error:', error);
    return NextResponse.json(
      { error: error.message || 'Error updating donation status' },
      { status: 500 }
    );
  }
}
