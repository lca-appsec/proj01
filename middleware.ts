import { NextResponse } from "next/server";

export function middleware() {
  // Add middleware logic here if needed
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Add matcher patterns here if middleware is needed
    // e.g., "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
