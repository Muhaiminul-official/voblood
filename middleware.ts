import { NextRequest, NextResponse } from 'next/server';
import { verifyTokenEdge } from './lib/auth-edge';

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

    const decoded = verifyTokenEdge(token);

    if (!decoded) {
      // Invalid token
      if (!pathname.startsWith('/api')) {
        return NextResponse.redirect(new URL('/login', request.url));
      }
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Check if admin route and user is not admin
    if (isAdminRoute && decoded.role !== 'admin') {
      if (!pathname.startsWith('/api')) {
        return NextResponse.redirect(new URL('/', request.url));
      }
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Add user info to request headers for API routes
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', decoded.userId);
    requestHeaders.set('x-user-email', decoded.email);
    requestHeaders.set('x-user-role', decoded.role);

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
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
