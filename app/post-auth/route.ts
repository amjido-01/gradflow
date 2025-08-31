import { NextResponse } from "next/server";
import  prisma  from "@/lib/prisma"; // <-- your Prisma client
import { auth } from "@/lib/auth";     // <-- your Better Auth server instance

export async function GET(req: Request) {
  // 1) Get the current session/user from Better Auth.
  // Adjust to your helper – common patterns are:
  // const session = await auth.api.getSession({ headers: req.headers });
  // OR: const { user } = await auth();  (if you exported a helper)
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session || !session.user) {
    // not logged in
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 2) Update login timestamps and read onboarding flags
  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      lastLoginAt: new Date(),
      firstVisitAt: { set: (await prisma.user.findUnique({ where: { id: session.user.id }, select: { firstVisitAt: true } }))?.firstVisitAt ?? new Date() }
    },
  });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { onboardingCompleted: true },
  });

  const dest = user?.onboardingCompleted ? "/dashboard" : "/onboarding";
  return NextResponse.redirect(new URL(dest, req.url));
}
