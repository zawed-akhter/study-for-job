// user details are show 


"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// TypeScript ka proper type interface
interface UserType {
  name: string;
  email: string;
  role: string;
  _id: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("accessToken");

      // Security Guard: Data ya token na ho toh signin par bhej do
      if (!storedUser || !token) {
        router.push("/signin");
        return;
      }

      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("User data parse karne me error:", err);
      } finally {
        setLoading(false);
      }
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    router.push("/signin");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <p className="text-lg font-semibold text-[#334155]">Loading Profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <div className="max-w-4xl mx-auto bg-white border-2 border-[#0D082C] rounded-[20px] p-6 md:p-8 shadow-[0_4px_0_0_#0D082C]">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A]">
              Welcome Back, <span className="text-[#4F46E5]">{user?.name || "User"}</span>! 👋
            </h1>
            <p className="text-sm text-[#64748B] mt-1">
              Aap apne account me successfully logged in hain.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-pink-500 text-white px-5 py-2.5 rounded-xl font-bold text-xs border-2 border-[#0D082C] shadow-[0_3px_0_0_#0D082C] hover:translate-y-[1px] hover:shadow-[0_2px_0_0_#0D082C] active:translate-y-[3px] active:shadow-none transition-all"
          >
            Logout ⎋
          </button>
        </div>

        {/* User Details Neo-brutalist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          
          <div className="bg-[#F8F9FC] border border-[#E2E8F0] p-4 rounded-xl">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Full Name</span>
            <p className="text-base font-bold text-[#334155] mt-1">{user?.name}</p>
          </div>

          <div className="bg-[#F8F9FC] border border-[#E2E8F0] p-4 rounded-xl">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Email Address</span>
            <p className="text-base font-bold text-[#334155] mt-1">{user?.email}</p>
          </div>

          <div className="bg-[#F8F9FC] border border-[#E2E8F0] p-4 rounded-xl">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Account Role</span>
            <div className="mt-1">
              <span className="inline-block bg-[#FFB649] text-[#0D082C] text-xs font-black px-2.5 py-1 rounded-md border border-[#0D082C]">
                {user?.role}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}