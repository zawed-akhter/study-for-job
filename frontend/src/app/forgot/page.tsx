"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  forgotPassword,
  verifyForgotPasswordOtp,
  resetPassword,
} from "@/lib/api";

export default function ForgotPassword() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSendOtp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await forgotPassword(email);
      if (data.success) {
        setSuccess("✅ OTP bhej diya gaya. Email check karein.");
        setStep(2);
      } else {
        setError(data.message || "OTP bhejne mein problem aayi");
      }
    } catch {
      setError("Server se connect nahi hua. Backend on hai?");
    }

    setLoading(false);
  };

  const handleVerifyOtp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await verifyForgotPasswordOtp(email, otp);
      if (data.success) {
        setSuccess("✅ OTP verify ho gaya. Ab naya password set karein.");
        setStep(3);
      } else {
        setError(data.message || "OTP galat hai");
      }
    } catch {
      setError("Server se connect nahi hua.");
    }

    setLoading(false);
  };

  const handleResetPassword = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("Passwords match nahi ho rahe hain");
      setLoading(false);
      return;
    }

    try {
      const data = await resetPassword(email, otp, newPassword);
      if (data.success) {
        setSuccess("✅ Password reset ho gaya. Ab login karein.");
        setTimeout(() => router.push("/signin"), 1500);
      } else {
        setError(data.message || "Reset karte waqt problem aayi");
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
            {step === 1
              ? "Forgot Password"
              : step === 2
                ? "Verify OTP"
                : "Reset Password"}
          </h2>
          <p className="text-[#64748B] text-sm mt-3 leading-relaxed">
            {step === 1
              ? "Apna email daalein aur hum aapko password reset OTP bhej denge."
              : step === 2
                ? `OTP bheja gaya: ${email}`
                : "Naya password set karein."}
          </p>
        </div>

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

        {step === 1 && (
          <form className="space-y-5" onSubmit={handleSendOtp}>
            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-[30px] font-bold text-sm shadow-[0_4px_0_0_#0D082C] border-2 border-[#0D082C] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-60"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {step === 2 && (
          <form className="space-y-5" onSubmit={handleVerifyOtp}>
            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">
                OTP
              </label>
              <input
                type="text"
                placeholder="123456"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                maxLength={6}
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-[30px] font-bold text-sm shadow-[0_4px_0_0_#0D082C] border-2 border-[#0D082C] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              type="button"
              className="w-full bg-white text-gray-600 border border-gray-200 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all"
              onClick={() => {
                setStep(1);
                setError("");
                setSuccess("");
              }}
            >
              ← Back
            </button>
          </form>
        )}

        {step === 3 && (
          <form className="space-y-5" onSubmit={handleResetPassword}>
            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">
                New Password
              </label>
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#0F172A] mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full p-3.5 rounded-lg bg-white border border-[#E2E8F0] outline-none text-[#334155] placeholder-[#94A3B8] focus:border-gray-400 text-sm transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-[30px] font-bold text-sm shadow-[0_4px_0_0_#0D082C] border-2 border-[#0D082C] hover:translate-y-[2px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-60"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        <p className="mt-8 text-center text-[#64748B] text-sm font-medium">
          Remembered your password?{" "}
          <Link
            href="/signin"
            className="text-[#4F46E5] font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
