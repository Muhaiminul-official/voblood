import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = [
  '/api/auth/profile',
  '/api/donors/update',
  '/api/donors/update-donation',
  '/api/requests',
  '/api/admin',
  '/dashboard',
];

const adminRoutes = ['/api/admin', '/admin'];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Check if it's a protected route
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route));

  if (isProtectedRoute || isAdminRoute) {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      // If trying to access protected page, redirect to login
      if (!pathname.startsWith('/api')) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
      // If trying to access protected API, return 401
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Token exists, pass it along to the route handler for verification
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-token', token);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/auth/profile',
    '/api/donors/update',
    '/api/donors/update-donation',
    '/api/requests/:path*',
    '/api/admin/:path*',
    '/dashboard',
    '/admin/:path*',
  ],
};
