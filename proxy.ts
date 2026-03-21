import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  // Define public paths that don't require authentication
  const isPublicPath = pathname === '/login' || pathname === '/signup'

  // If user has a cookie and is on login/signup, redirect to home
  // (AuthContext will then redirect to the correct dashboard)
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Dashboard protection is handled client-side via AuthContext + localStorage
  // We do NOT block dashboard routes here because cookies may not be
  // available in production (cross-domain), but localStorage + headers work fine.

  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/login',
    '/signup',
  ],
}
