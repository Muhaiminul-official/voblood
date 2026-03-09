import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const skip = (page - 1) * limit;

    const donors = await User.find({ role: 'donor', availabilityStatus: 'Available' })
      .select('-password')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments({
      role: 'donor',
      availabilityStatus: 'Available',
    });

    return NextResponse.json(
      {
        donors: donors.map(donor => ({
          id: donor._id,
          name: donor.name,
          bloodGroup: donor.bloodGroup,
          phone: donor.phone,
          division: donor.division,
          district: donor.district,
          upazila: donor.upazila,
          address: donor.address,
          lastDonationDate: donor.lastDonationDate,
          availabilityStatus: donor.availabilityStatus,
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
    console.error('Get donors error:', error);
    return NextResponse.json(
      { error: error.message || 'Error fetching donors' },
      { status: 500 }
    );
  }
}
