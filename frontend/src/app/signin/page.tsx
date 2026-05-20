"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";
import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";

function SignInContent() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // 1. Google Login Handler (TypeScript Safe)
  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("http://localhost:5000/api/v1/users/google-login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token: tokenResponse.access_token }),
        });

        const data = await res.json();

        if (data.success) {
          // ✅ ADDED: Details save ho rahi hain sahi key ke sath
          localStorage.setItem("accessToken", data.data.accessToken);
          localStorage.setItem("user", JSON.stringify(data.data.user));
          router.push("/dashboard"); // Dashboard folder wale route par land karega
        } else {
          setError(data.message || "Google login fail ho gaya.");
        }
      } catch {
        setError("Server se connect nahi hua. Backend server on hai?");
      }
      setLoading(false);
    },
    onError: () => {
      setError("Google Sign-In cancel ya fail ho gaya.");
    },
  });

  // 2. Normal Email/Password Login Handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(email, password);

      if (data.success) {
        // Token aur User details local storage me daal rahe hain
        localStorage.setItem("accessToken", data.data.accessToken);
        localStorage.setItem("user", JSON.stringify(data.data.user));
        router.push("/dashboard"); 
      } else {
        setError(data.message || "Email ya password galat hai");
      }
    } catch {
      setError("Server se connect nahi hua. Backend on hai?");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-8">
      <div className="bg-[#F8F9FC] p-8 md:p-10 rounded-[20px] shadow-sm w-full max-w-md border border-[#E2E8F0]">
        
        <div className="text-left mb-6">
          <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">Welcome back!</h2>
          <p className="text-[#64748B] text-sm mt-3 leading-relaxed">
            Hey there! Ready to log in? Just enter your email and password below and you will be back in action in no time.
          </p>
        </div>

        {/* Google Button */}
        <button 
          type="button" 
          onClick={() => loginWithGoogle()}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-white border border-[#E2E8F0] py-3.5 rounded-lg text-sm font-semibold text-[#334155] hover:bg-gray-50 transition-all mb-5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
          {loading ? "Connecting..." : "Continue with Google"}
        </button>

        {/* Separator */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-[#E2E8F0]"></div>
          <span className="px-3 text-sm text-[#64748B]">or</span>
          <div className="flex-1 border-t border-[#E2E8F0]"></div>
        </div>

        {/* Error box */}
        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
            ⚠️ {error}
          </div>
        )}

        {/* Sign In Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold text-[#0F172A] mb-2">
              Email <span className="text-pink-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
              className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#0F172A] mb-2">
              Password <span className="text-pink-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              required
              className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
            />
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between text-xs font-semibold text-[#4F46E5] pt-1">
            <label className="flex items-center gap-2 text-[#334155] font-medium cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-[#E2E8F0] accent-[#FFB649]" />
              Remember me
            </label>
            <Link href="/forgot" className="hover:underline">Forgot Password?</Link>
          </div>

          {/* Yellow Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-[30px] font-bold text-sm shadow-[0_4px_0_0_#0D082C] border-2 border-[#0D082C] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : <>Sign In <span className="text-base">→</span></>}
          </button>
        </form>

        <p className="mt-8 text-center text-[#64748B] text-sm font-medium">
          Don't have an account?{" "}
          <Link href="/signup" className="text-[#4F46E5] font-semibold hover:underline">Sign Up</Link>
        </p>

      </div>
    </div>
  );
}

export default function SignIn() {
  return (
    <GoogleOAuthProvider clientId="238389279055-4nlokek08u5cc6t32b4cn65v77du0u24.apps.googleusercontent.com">
      <SignInContent />
    </GoogleOAuthProvider>
  );
}