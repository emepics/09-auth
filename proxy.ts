import { NextResponse, type NextRequest } from "next/server";
import { parseSetCookie } from "cookie";
import { checkSession } from "@/lib/api/serverApi";
const privateRoutes = ["/notes", "/profile"];
const publicRoutes = ["/sign-in", "/sign-up"];
export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const restricted = privateRoutes.some(
    (route) => path === route || path.startsWith(route + "/"),
  );
  let valid = false;
  const fresh: string[] = [];
  if (req.cookies.has("accessToken") || req.cookies.has("refreshToken")) {
    try {
      const response = await checkSession();
      valid = response.data.success;
      for (const raw of response.headers["set-cookie"] ?? []) {
        const cookie = parseSetCookie(raw);
        if (cookie.value) {
          req.cookies.set(cookie.name, cookie.value);
          fresh.push(raw);
        }
      }
    } catch {
      valid = false;
    }
  }
  if (restricted && !valid)
    return NextResponse.redirect(new URL("/sign-in", req.url));
  const result =
    valid && publicRoutes.includes(path)
      ? NextResponse.redirect(new URL("/profile", req.url))
      : NextResponse.next({ request: { headers: req.headers } });
  for (const raw of fresh) result.headers.append("Set-Cookie", raw);
  return result;
}
export const config = {
  matcher: ["/notes/:path*", "/profile/:path*", "/sign-in", "/sign-up"],
};
