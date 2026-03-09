import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import BloodRequest from '@/lib/models/BloodRequest';
import User from '@/lib/models/User';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const userId = request.headers.get('x-user-id');
    const userRole = request.headers.get('x-user-role');
    const { id } = await params;

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const bloodRequest = await BloodRequest.findById(id);

    if (!bloodRequest) {
      return NextResponse.json(
        { error: 'Blood request not found' },
        { status: 404 }
      );
    }

    // Check if user is the creator or admin
    if (bloodRequest.createdBy.toString() !== userId && userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    await BloodRequest.findByIdAndDelete(id);

    return NextResponse.json(
      { message: 'Blood request deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Delete request error:', error);
    return NextResponse.json(
      { error: error.message || 'Error deleting blood request' },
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

    const userId = request.headers.get('x-user-id');
    const userRole = request.headers.get('x-user-role');
    const { id } = await params;

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const bloodRequest = await BloodRequest.findById(id);

    if (!bloodRequest) {
      return NextResponse.json(
        { error: 'Blood request not found' },
        { status: 404 }
      );
    }

    // Check if user is the creator or admin
    if (bloodRequest.createdBy.toString() !== userId && userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { status } = body;

    if (status) {
      if (!['Active', 'Completed', 'Cancelled'].includes(status)) {
        return NextResponse.json(
          { error: 'Invalid status' },
          { status: 400 }
        );
      }
      bloodRequest.status = status;
    }

    await bloodRequest.save();
    await bloodRequest.populate('createdBy', 'name email phone');

    return NextResponse.json(
      {
        message: 'Blood request updated successfully',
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
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Update request error:', error);
    return NextResponse.json(
      { error: error.message || 'Error updating blood request' },
      { status: 500 }
    );
  }
}
