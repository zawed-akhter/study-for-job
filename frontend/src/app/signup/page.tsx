"use client";
import Link from 'next/link';

// 1. Function define karein
function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F4FD] pt-20 px-4">
      <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-[#0D082C]">Join SkillGro</h2>
          <p className="text-gray-500 mt-2">Create your account to start learning</p>
        </div>
        
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-[#0D082C] mb-2">First Name</label>
              <input type="text" placeholder="John" className="w-full p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 outline-none focus:border-[#5C51EF]" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#0D082C] mb-2">Last Name</label>
              <input type="text" placeholder="Doe" className="w-full p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 outline-none focus:border-[#5C51EF]" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-[#0D082C] mb-2">Email Address</label>
            <input type="email" placeholder="hello@example.com" className="w-full p-4 rounded-xl bg-[#F8FAFC] border border-gray-100 outline-none focus:border-[#5C51EF]" />
          </div>
          <button className="w-full bg-[#FFB649] text-[#0D082C] py-4 rounded-xl font-bold shadow-lg hover:bg-[#ffae00] transition-all">
            Register Now
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 text-sm">
          Already have an account? <Link href="/signin" className="text-[#5C51EF] font-bold no-underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

// 2. IS LINE KO ZAROOR CHECK KAREIN (Ye hi missing hogi)
export default SignUp;