import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PRODUCTION_ORIGIN = 'https://www.goldfishmarketing.co.ke';

export function middleware(request: NextRequest) {
  const rawHost = request.headers.get('host') ?? '';
  const host = rawHost.toLowerCase().split(':')[0];

  if (host === 'goldfish-digital-site.vercel.app' || host === 'goldfishmarketing.co.ke') {
    const targetUrl = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      PRODUCTION_ORIGIN
    );
    return NextResponse.redirect(targetUrl, 301);
  }

  if (host.endsWith('.vercel.app') || host.endsWith('.netlify.app')) {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|css|js|map)$).*)',
  ],
};
