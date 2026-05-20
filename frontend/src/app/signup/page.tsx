"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser, verifyOTP } from "@/lib/api";

export default function SignUp() {
  const router = useRouter();
  const [step, setStep]         = useState<1 | 2>(1);
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); 
  const [otp, setOtp]           = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [success, setSuccess]   = useState("");

  // 1. Submit Registration Form
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords match nahi ho rahe hain!");
      setLoading(false);
      return;
    }

    try {
      const data = await registerUser(name, email, password);
      if (data.success) {
        setSuccess("✅ OTP aapke email pe bheja gya!");
        setStep(2);
      } else {
        setError(data.message || "Registration fail hui");
      }
    } catch {
      setError("Server se connect nahi hua. Backend on hai?");
    }
    setLoading(false);
  };

  // 2. Submit OTP Verification Form (With Auto-Login Integration)
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await verifyOTP(email, otp);
      if (data.success) {
        // ✅ ADDED: Auto-login response elements save karna
        setSuccess("✅ Email verify ho gaya! Auto-logging in...");
        
        if (data.data?.accessToken && data.data?.user) {
          localStorage.setItem("accessToken", data.data.accessToken);
          localStorage.setItem("user", JSON.stringify(data.data.user));
          setTimeout(() => router.push("/dashboard"), 1500);
        } else {
          // Fallback agar backend auto login object na bheje tabhi purana target route chale
          setTimeout(() => router.push("/signin"), 1500);
        }
      } else {
        setError(data.message || "OTP galat hai");
      }
    } catch {
      setError("Server se connect nahi hua.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-8">
      <div className="bg-[#F8F9FC] p-8 md:p-10 rounded-[20px] shadow-sm w-full max-w-md border border-[#E2E8F0]">
        
        <div className="text-left mb-6">
          <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">
            {step === 1 ? "Create Your Account" : "Verify Your Email"}
          </h2>
          <p className="text-[#64748B] text-sm mt-3 leading-relaxed">
            {step === 1 
              ? "Hey there! Ready to join the party? We just need a few details from you to get started." 
              : `OTP bheja gaya: ${email}`
            }
          </p>
        </div>

        {step === 1 && (
          <>
            {/* Google Button */}
            <button 
              type="button" 
              className="w-full flex items-center justify-center gap-2 bg-white border border-[#E2E8F0] py-3.5 rounded-lg text-sm font-semibold text-[#334155] hover:bg-gray-50 transition-all mb-5"
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
              Continue with Google
            </button>

            {/* Separator */}
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-[#E2E8F0]"></div>
              <span className="px-3 text-sm text-[#64748B]">or</span>
              <div className="flex-1 border-t border-[#E2E8F0]"></div>
            </div>
          </>
        )}

        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div className="mb-5 bg-green-50 border border-green-200 text-green-600 text-sm px-4 py-3 rounded-xl">
            {success}
          </div>
        )}

        {/* STEP 1 - Register */}
        {step === 1 && (
          <form className="space-y-5" onSubmit={handleRegister}>
            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">Email</label>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">Password</label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>

            <div className="pb-2">
              <label className="block text-sm font-bold text-[#0F172A] mb-2">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-[30px] font-bold text-sm shadow-[0_4px_0_0_#0D082C] border-2 border-[#0D082C] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[4px] active:shadow-none transition-all flex items-center justify-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Registering..." : <>Sign Up <span className="text-base">→</span></>}
            </button>
          </form>
        )}

        {/* STEP 2 - OTP */}
        {step === 2 && (
          <form className="space-y-5" onSubmit={handleVerifyOTP}>
            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">Enter OTP</label>
              <input
                type="text"
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                maxLength={6}
                className="w-full p-4 rounded-xl bg-white border border-[#E2E8F0] outline-none text-center text-2xl font-bold tracking-widest text-[#334155]"
              />
              <p className="text-xs text-[#64748B] mt-2 text-center">
                Email check karo — OTP wahan aaya hoga
              </p>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-[30px] font-bold text-sm shadow-[0_4px_0_0_#0D082C] border-2 border-[#0D082C] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify OTP ✓"}
            </button>
            
            <button
              type="button"
              onClick={() => { setStep(1); setError(""); setSuccess(""); }}
              className="w-full bg-white text-gray-600 border border-gray-200 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all"
            >
              ← Wapas jao
            </button>
          </form>
        )}

        <p className="mt-8 text-center text-[#64748B] text-sm font-medium">
          Already have an account?{" "}
          <Link href="/signin" className="text-[#4F46E5] font-semibold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}