import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const bloodGroup = searchParams.get('bloodGroup');
    const division = searchParams.get('division');
    const district = searchParams.get('district');
    const upazila = searchParams.get('upazila');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    // Build filter query
    const filter: any = {
      role: 'donor',
      availabilityStatus: 'Available',
    };

    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (division) filter.division = division;
    if (district) filter.district = district;
    if (upazila) filter.upazila = upazila;

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Execute query
    const donors = await User.find(filter)
      .select('-password')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    // Get total count
    const total = await User.countDocuments(filter);

    // Check if last donation date is within 90 days (eligibility check)
    const donorsWithEligibility = donors.map(donor => {
      const lastDonation = donor.lastDonationDate;
      const today = new Date();
      let isEligibleToDonate = true;

      if (lastDonation) {
        const daysSinceLastDonation = Math.floor(
          (today.getTime() - lastDonation.getTime()) / (1000 * 60 * 60 * 24)
        );
        isEligibleToDonate = daysSinceLastDonation >= 90;
      }

      return {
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
        isEligibleToDonate,
      };
    });

    return NextResponse.json(
      {
        donors: donorsWithEligibility,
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
    console.error('Donors search error:', error);
    return NextResponse.json(
      { error: error.message || 'Error searching donors' },
      { status: 500 }
    );
  }
}
