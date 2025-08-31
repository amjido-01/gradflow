// app/api/onboarding/route.ts
import  prisma  from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(req: Request) {
//   const session = await getServerSession();
//   if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
 const session = await auth.api.getSession({ headers: req.headers });
  if (!session || !session.user) {
    // not logged in
    return NextResponse.redirect(new URL("/login", req.url));
  }
  const body = await req.json();

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      onboardingData: body.onboardingData,
      onboardingCompleted: body.onboardingCompleted ?? false,
      onboardingStep: body.onboardingStep ?? 0
    },
  });

  return NextResponse.json(user);
}
