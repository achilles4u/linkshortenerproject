import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignInButton } from "@/components/auth/sign-in-button";
import { SignUpButton } from "@/components/auth/sign-up-button";

export default async function Home() {
  const { userId } = auth();

  if (userId) {
    redirect("/dashboard");
  }
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-center px-4 py-20 sm:py-32">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-black dark:text-white">
              Shorten Your Links
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
              Create short, memorable links in seconds. Track analytics and manage all your shortened URLs from one dashboard.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 max-w-xs mx-auto sm:max-w-none">
            <SignInButton />
            <SignUpButton />
          </div>
        </div>
      </main>
    </div>
  );
}
