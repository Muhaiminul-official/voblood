import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import BloodRequest from '@/lib/models/BloodRequest';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status') || 'Active';

    const skip = (page - 1) * limit;

    const filter: any = {};
    if (status) filter.status = status;

    const requests = await BloodRequest.find(filter)
      .populate('createdBy', 'name email phone')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await BloodRequest.countDocuments(filter);

    return NextResponse.json(
      {
        requests: requests.map(req => ({
          id: req._id,
          patientName: req.patientName,
          bloodGroup: req.bloodGroup,
          hospital: req.hospital,
          division: req.division,
          district: req.district,
          upazila: req.upazila,
          contactNumber: req.contactNumber,
          requiredDate: req.requiredDate,
          message: req.message,
          status: req.status,
          createdBy: {
            id: req.createdBy._id,
            name: req.createdBy.name,
            email: req.createdBy.email,
            phone: req.createdBy.phone,
          },
          createdAt: req.createdAt,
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
    console.error('Get requests error:', error);
    return NextResponse.json(
      { error: error.message || 'Error fetching requests' },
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
    const {
      patientName,
      bloodGroup,
      hospital,
      division,
      district,
      upazila,
      contactNumber,
      requiredDate,
      message,
    } = body;

    // Validation
    if (
      !patientName ||
      !bloodGroup ||
      !hospital ||
      !division ||
      !district ||
      !contactNumber ||
      !requiredDate
    ) {
      return NextResponse.json(
        { error: 'Please provide all required fields' },
        { status: 400 }
      );
    }

    const bloodRequest = await BloodRequest.create({
      patientName,
      bloodGroup,
      hospital,
      division,
      district,
      upazila,
      contactNumber,
      requiredDate: new Date(requiredDate),
      message,
      createdBy: userId,
      status: 'Active',
    });

    await bloodRequest.populate('createdBy', 'name email phone');

    return NextResponse.json(
      {
        message: 'Blood request created successfully',
        request: {
          id: bloodRequest._id,
          patientName: bloodRequest.patientName,
          bloodGroup: bloodRequest.bloodGroup,
          hospital: bloodRequest.hospital,
          division: bloodRequest.division,
          district: bloodRequest.district,
          upazila: bloodRequest.upazila,
          contactNumber: bloodRequest.contactNumber,
          requiredDate: bloodRequest.requiredDate,
          message: bloodRequest.message,
          status: bloodRequest.status,
          createdAt: bloodRequest.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Create request error:', error);
    return NextResponse.json(
      { error: error.message || 'Error creating blood request' },
      { status: 500 }
    );
  }
}
