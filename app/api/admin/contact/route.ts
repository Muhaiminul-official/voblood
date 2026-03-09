import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import ContactMessage from '@/lib/models/ContactMessage';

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

    const skip = (page - 1) * limit;

    const messages = await ContactMessage.find()
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await ContactMessage.countDocuments();

    return NextResponse.json(
      {
        messages: messages.map(msg => ({
          id: msg._id,
          name: msg.name,
          email: msg.email,
          subject: msg.subject,
          message: msg.message,
          createdAt: msg.createdAt,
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
    console.error('Admin get messages error:', error);
    return NextResponse.json(
      { error: error.message || 'Error fetching messages' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await connectDB();

    const userRole = request.headers.get('x-user-role');

    if (userRole !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Message ID is required' },
        { status: 400 }
      );
    }

    const result = await ContactMessage.findByIdAndDelete(id);

    if (!result) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Message deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Admin delete message error:', error);
    return NextResponse.json(
      { error: error.message || 'Error deleting message' },
      { status: 500 }
    );
  }
}
