import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import BloodRequest from '@/lib/models/BloodRequest';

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

    // Get statistics
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const availableDonors = await User.countDocuments({
      role: 'donor',
      availabilityStatus: 'Available',
    });
    const notAvailableDonors = await User.countDocuments({
      role: 'donor',
      availabilityStatus: 'Not Available',
    });

    // Blood group distribution
    const bloodGroupDistribution = await User.aggregate([
      { $match: { role: 'donor' } },
      { $group: { _id: '$bloodGroup', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    // Blood requests statistics
    const totalRequests = await BloodRequest.countDocuments();
    const activeRequests = await BloodRequest.countDocuments({ status: 'Active' });
    const completedRequests = await BloodRequest.countDocuments({ status: 'Completed' });
    const cancelledRequests = await BloodRequest.countDocuments({ status: 'Cancelled' });

    // Recent requests
    const recentRequests = await BloodRequest.find()
      .populate('createdBy', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(5);

    return NextResponse.json(
      {
        donors: {
          total: totalDonors,
          available: availableDonors,
          notAvailable: notAvailableDonors,
          bloodGroupDistribution,
        },
        requests: {
          total: totalRequests,
          active: activeRequests,
          completed: completedRequests,
          cancelled: cancelledRequests,
          recent: recentRequests.map(req => ({
            id: req._id,
            patientName: req.patientName,
            bloodGroup: req.bloodGroup,
            hospital: req.hospital,
            status: req.status,
            requiredDate: req.requiredDate,
            createdAt: req.createdAt,
          })),
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Admin stats error:', error);
    return NextResponse.json(
      { error: error.message || 'Error fetching statistics' },
      { status: 500 }
    );
  }
}
