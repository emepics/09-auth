import { NextResponse, type NextRequest } from "next/server";
import { parseSetCookie } from "cookie";
import { checkSession } from "@/lib/api/serverApi";

const privateRoutes = ["/notes", "/profile"];
const publicRoutes = ["/sign-in", "/sign-up"];

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isPrivate = privateRoutes.some(
    (route) => path === route || path.startsWith(route + "/"),
  );
  const isPublic = publicRoutes.includes(path);
  const accessToken = req.cookies.get("accessToken")?.value;
  const refreshToken = req.cookies.get("refreshToken")?.value;

  const authenticated = () =>
    isPublic
      ? NextResponse.redirect(new URL("/", req.url))
      : NextResponse.next();

  if (accessToken) return authenticated();

  if (!accessToken && refreshToken) {
    try {
      const session = await checkSession();
      if (session.data.success) {
        const response = authenticated();
        for (const raw of session.headers["set-cookie"] ?? []) {
          const cookie = parseSetCookie(raw);
          if (cookie.value)
            response.cookies.set(cookie.name, cookie.value, cookie);
        }
        return response;
      }
    } catch {
      // A failed refresh leaves the visitor signed out.
    }
  }

  return isPrivate
    ? NextResponse.redirect(new URL("/sign-in", req.url))
    : NextResponse.next();
}

export const config = {
  matcher: ["/notes/:path*", "/profile/:path*", "/sign-in", "/sign-up"],
};
