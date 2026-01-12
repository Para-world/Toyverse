import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Define paths that are protected
  const isAdminPath = path.startsWith('/admin');
  const isLoginPage = path === '/admin/login';

  // Get the token from cookies
  const token = request.cookies.get('admin_token');

  // Multi-step logic:
  // 1. If trying to access protected admin route (not login) and no token -> Redirect to Login
  if (isAdminPath && !isLoginPage && !token) {
    const url = request.nextUrl.clone();
    url.pathname = '/admin/login';
    return NextResponse.redirect(url);
  }

  // 2. If trying to access login page AND has token -> Redirect to Admin Dashboard
  if (isLoginPage && token) {
    const url = request.nextUrl.clone();
    url.pathname = '/admin';
    return NextResponse.redirect(url);
  }

  // 3. User Protection
  const isProtectedUserPath = path.startsWith('/profile') || path.startsWith('/orders');
  const userToken = request.cookies.get('token');

  if (isProtectedUserPath && !userToken) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
