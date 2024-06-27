import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Add a new header x-current-path which passes the path to downstream components
  const headers = new Headers(request.headers);
  headers.set('x-current-path', request.nextUrl.pathname);

  return NextResponse.next({ headers });
}

// Dynamically generated matcher don't work, it has to be hard-coded
export const config = {
  // Make sure these matchers are always in sync with "AUTH_GUARD" and "USER_GUARD" in "@/constants/auth"
  matcher: [
    '/login/:path*',
    '/register/:path*',
    '/preprocessing/:path*',
    '/profile/:path*',
    '/forget-password/:path*',
    '/verification/:path*',
  ],
};
