import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: {
    next?: string;
  };
}) {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full">
        <div className="mb-6 text-center">
          <p className="text-2xl font-semibold text-foreground">TrackBag</p>
          <p className="mt-1 text-sm text-muted">Control simple de equipajes</p>
        </div>
        <LoginForm nextPath={searchParams?.next} />
      </div>
    </main>
  );
}
