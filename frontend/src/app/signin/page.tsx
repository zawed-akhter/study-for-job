"use client";
import Link from 'next/link'; // <--- Ye line add karein

export default function SignIn() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F4FD] pt-20 px-4">
      <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-[#0D082C]">Welcome Back!</h2>
          <p className="text-gray-500 mt-2">Sign in to continue your learning journey</p>
        </div>
        
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-bold text-[#0D082C] mb-2">Email Address</label>
            <input type="email" placeholder="hello@example.com" className="w-full p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 outline-none focus:border-[#5C51EF] transition-all" />
          </div>
          <div>
            <label className="block text-sm font-bold text-[#0D082C] mb-2">Password</label>
            <input type="password" placeholder="••••••••" className="w-full p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 outline-none focus:border-[#5C51EF] transition-all" />
          </div>
          <button className="w-full bg-[#5C51EF] text-white py-4 rounded-xl font-bold shadow-lg hover:bg-[#4338CA] transition-all">
            Sign In Now
          </button>
        </form>

        <p className="mt-6 text-gray-500">
          Don't have an account? <Link href="/signup" className="text-[#5C51EF] font-bold">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}