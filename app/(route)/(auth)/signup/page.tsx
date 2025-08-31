"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { GoogleAuthButton } from "@/components/google-auth-button";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(e.currentTarget);

      const res = await signUp.email({
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      });

      if (res.error) {
        setError(res.error.message || "Something went wrong.");
      } else {
        router.push("/post-auth");
      }
    } catch (err: unknown) {
      console.error("Sign-up failed:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const handleGoogleAuthError = (errorMessage: string) => {
    setError(errorMessage);
  };

  const handleGoogleAuthSuccess = () => {
    console.log("Google sign-up successful");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-purple-500 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden flex">
        {/* Left side - Welcome section with mountain background */}
        <div className="hidden lg:flex lg:w-1/2 relative">
          <div
            className="w-full h-full bg-cover bg-center relative"
            style={{
              backgroundImage: `url('/mountain-landscape-with-snow-peaks-and-forest-dark.png')`,
            }}
          >
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 p-12 flex flex-col justify-center h-full text-white">
              <h1 className="text-4xl font-bold mb-6">Welcome</h1>
              <p className="text-lg mb-8 leading-relaxed">
                <span className="font-semibold">StudyAssist</span> is a powerful
                AI writing assistant that helps students and researchers write
                better, faster, and more confidently. StudyAssist makes it easy
                to produce top-quality academic content.
              </p>
              <Link
                href="/"
                className="text-purple-300 hover:text-purple-200 font-medium underline transition-colors"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>

        {/* Right side - Signup form */}
        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Create free account
            </h2>

            {/* Error display */}
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}

            {/* Google signup button */}
            <GoogleAuthButton
              text="Sign up with Google"
              redirectUrl="/post-auth"
              onSuccess={handleGoogleAuthSuccess}
              onError={handleGoogleAuthError}
              disabled={loading}
            />

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500 font-medium">
                  OR
                </span>
              </div>
            </div>

            {/* Signup form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="fullName"
                    className="text-gray-700 font-medium"
                  >
                    Full Name
                  </Label>
                  <Input
                    name="name"
                    id="name"
                    type="text"
                    placeholder="Uthman"
                    className="mt-2 h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
                {/* <div>
                  <Label
                    htmlFor="lastName"
                    className="text-gray-700 font-medium"
                  >
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    placeholder="Oyedeji"
                    className="mt-2 h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div> */}
              </div>

              <div>
                <Label htmlFor="email" className="text-gray-700 font-medium">
                  Email Address
                </Label>
                <Input
                  name="email"
                  id="email"
                  type="email"
                  placeholder="uthman@gmail.com"
                  className="mt-2 h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-gray-700 font-medium">
                  Password
                </Label>
                <Input
                  name="password"
                  id="password"
                  type="password"
                  placeholder="Password"
                  className="mt-2 h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>

              {/* <div>
                <Label
                  htmlFor="referralCode"
                  className="text-gray-700 font-medium"
                >
                  Referral Code
                </Label>
                <Input
                  id="referralCode"
                  type="text"
                  placeholder="p0ZoB1FwH6"
                  className="mt-2 h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                />
              </div> */}

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-medium"
              >
                {loading ? "Signing up..." : "Sign Up"}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-purple-600 hover:text-purple-700 font-medium"
                >
                  Log In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
