// hooks/useGoogleAuth.ts
"use client";

import { useState } from "react";
import { signIn } from "@/lib/auth-client";

interface UseGoogleAuthProps {
  redirectUrl?: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export function useGoogleAuth({
  redirectUrl = "/dashboard",
  onSuccess,
  onError,
}: UseGoogleAuthProps = {}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleAuth = async () => {
    setLoading(true);
    setError(null);
    console.log("Starting Google authentication process");

    try {
      await signIn.social({
        provider: "google",
        callbackURL: redirectUrl,
      });

      // Call success callback if provided
      onSuccess?.();
    } catch (err: unknown) {
      console.error("Google authentication error:", err);
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Google authentication failed. Please try again.";

      setError(errorMessage);

      // Call error callback if provided
      onError?.(errorMessage);

      setLoading(false);
    }
  };

  return {
    handleGoogleAuth,
    loading,
    error,
    setError, // Allow manual error clearing
  };
}
