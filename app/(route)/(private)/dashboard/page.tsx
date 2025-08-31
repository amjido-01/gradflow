import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";

// Server action for logout
async function logoutAction() {
  "use server";

  await auth.api.signOut({
    headers: await headers(),
  });

  redirect("/login");
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {onboardingCompleted: true},
  });

  if (!user?.onboardingCompleted) {
    redirect("/onboarding");
  }

  return (
    <div>
      <h1>Welcome {session.user.name}</h1>

      <form action={logoutAction}>
        <button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </form>
    </div>
  );
}
