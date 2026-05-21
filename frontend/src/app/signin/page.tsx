"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { googleLoginUser, loginUser } from "@/lib/api";

function SignInContent() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

  const saveSessionAndRedirect = (data: any) => {
    localStorage.setItem("accessToken", data.data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.data.user));
    router.push("/dashboard");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(email, password);
      if (data.success) {
        saveSessionAndRedirect(data);
      } else {
        setError(data.message || "Email ya password galat hai");
      }
    } catch {
      setError("Server se connect nahi hua. Backend on hai?");
    }

    setLoading(false);
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setLoading(true);
    setError("");

    try {
      const token = credentialResponse?.credential;
      if (!token) {
        setError("Google credential nahi mila. Dobara try karein.");
        setLoading(false);
        return;
      }

      const data = await googleLoginUser(token);
      if (data.success) {
        saveSessionAndRedirect(data);
      } else {
        setError(data.message || "Google sign in mein problem aayi");
      }
    } catch {
      setError("Google sign in mein server error hua");
    }

    setLoading(false);
  };

  const handleGoogleError = () => {
    setError("Google sign in failed. Please try again.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-8">
      <div className="bg-[#F8F9FC] p-8 md:p-10 rounded-[20px] shadow-sm w-full max-w-md border border-[#E2E8F0]">
        <div className="text-left mb-6">
          <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">
            Welcome back!
          </h2>
          <p className="text-[#64748B] text-sm mt-3 leading-relaxed">
            Hey there! Ready to log in? Use your email and password, or sign in
            with Google.
          </p>
        </div>

        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
            ⚠️ {error}
          </div>
        )}

        {googleClientId ? (
          <div className="mb-5">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              size="large"
              shape="pill"
              text="continue_with"
            />
          </div>
        ) : (
          <div className="mb-5 rounded-xl border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
            Google sign in is disabled. Set{" "}
            <code>NEXT_PUBLIC_GOOGLE_CLIENT_ID</code> in frontend environment.
          </div>
        )}

        <div className="flex items-center gap-3 mb-6">
          <span className="h-px flex-1 bg-slate-200"></span>
          <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
            or
          </span>
          <span className="h-px flex-1 bg-slate-200"></span>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold text-[#0F172A] mb-2">
              Email <span className="text-pink-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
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
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPassword(e.target.value)
              }
              required
              className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
            />
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-[#4F46E5] pt-1">
            <label className="flex items-center gap-2 text-[#334155] font-medium cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#E2E8F0] accent-[#FFB649]"
              />
              Remember me
            </label>
            <Link href="/forgot" className="hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-[30px] font-bold text-sm shadow-[0_4px_0_0_#0D082C] border-2 border-[#0D082C] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              "Signing in..."
            ) : (
              <>
                Sign In <span className="text-base">→</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-[#64748B] text-sm font-medium">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-[#4F46E5] font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function SignIn() {
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
  return googleClientId ? (
    <GoogleOAuthProvider clientId={googleClientId}>
      <SignInContent />
    </GoogleOAuthProvider>
  ) : (
    <SignInContent />
  );
}
