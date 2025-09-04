// actions/auth.ts
"use server";

// Action to log out the user
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type SignupActionState = {
  error?: string;
  formData?: {
    name: string;
    email: string;
    password: string; // Include password to preserve it
  };
};


export type LoginActionState = {
  error?: string;
  formData?: {
    email: string;
    password: string;
  };
};

// Action to sign in the user
export async function loginAction(
  prevState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  const email = formData.get("email") as string | null;
  const password = formData.get("password") as string | null;
 
  // Create preserved form data
  const preservedData = {
    email: email || "",
    password: password || "",
  };

  if (!email || !password) {
    return { 
      error: "All fields are required.",
      formData: preservedData
    };
  }

  try {
    const res = await auth.api.signInEmail({
      body: { email, password },
    });
   
    console.warn("Login response:", res);
   
    // If token is null, consider it a failure
    if (!res.token) {
      return { 
        error: "Login failed. Please check your credentials.",
        formData: preservedData
      };
    }
   
  } catch (err) {
    console.error("Login error:", err);
    
    // Handle specific error messages
    let errorMessage = "Unexpected error. Please try again.";
    
    if (err instanceof Error) {
      if (err.message.includes("credentials") || err.message.includes("password") || err.message.includes("email")) {
        errorMessage = "Invalid email or password.";
      } else if (err.message.includes("account")) {
        errorMessage = "Account not found or inactive.";
      } else {
        errorMessage = err.message;
      }
    }
    
    return { 
      error: errorMessage,
      formData: preservedData
    };
  }

  // IMPORTANT: redirect() must be called OUTSIDE of try-catch
  // because it throws a NEXT_REDIRECT error that Next.js needs to catch
  redirect("/post-auth");
}

// Action to sign up the user
export async function signupAction(
  prevState: SignupActionState,
  formData: FormData
): Promise<SignupActionState> {
  const name = formData.get("name") as string | null;
  const email = formData.get("email") as string | null;
  const password = formData.get("password") as string | null;

  // Create preserved form data
  const preservedData = {
    name: name || "",
    email: email || "",
    password: password || "",
  };

  if (!name || !email || !password) {
    return {
      error: "All fields are required.",
      formData: preservedData,
    };
  }

  try {
    const res = await auth.api.signUpEmail({
      body: { name, email, password },
    });

    console.warn("Signup response:", res);

    // If token is null, consider it a failure
    if (!res.token) {
      return {
        error: "Signup failed. Please try again.",
        formData: preservedData,
      };
    }
  } catch (err) {
    console.error("Signup error:", err);
    if (err instanceof Error) {
      return {
        error: err.message,
        formData: preservedData,
      };
    }
    return {
      error: "Unexpected error. Please try again.",
      formData: preservedData,
    };
  }

  // IMPORTANT: redirect() must be called OUTSIDE of try-catch
  // because it throws a NEXT_REDIRECT error that Next.js needs to catch
  redirect("/post-auth");
}

export async function logoutAction() {
  await auth.api.signOut({
    headers: await headers(),
  });

  redirect("/login");
}
