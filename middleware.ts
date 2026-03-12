import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  // Define public paths that don't require authentication
  const isPublicPath = pathname === '/login' || pathname === '/signup'

  // Define dashboard paths
  const isDashboardPath = 
    pathname.startsWith('/admin-dashboard') || 
    pathname.startsWith('/seller-dashboard') || 
    pathname.startsWith('/builder-dashboard')

  if (isDashboardPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (isPublicPath && token) {
    // If user is already logged in, redirect them to a common page
    // The AuthContext on that page will then handle redirection to the specific dashboard
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/login',
    '/signup',
    '/admin-dashboard/:path*',
    '/seller-dashboard/:path*',
    '/builder-dashboard/:path*',
  ],
}
