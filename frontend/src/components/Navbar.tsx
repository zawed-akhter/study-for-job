"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Mail,
  Globe,
  Info,
  ExternalLink,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [user, setUser] = useState<{
    name: string;
    email: string;
    role: string;
    _id: string;
  } | null>(null);

  // ── HOVER SUB-DROPDOWN LAYER STATE MANAGEMENT FOR HOME LINK ──
  const [isHomeDropdownOpen, setIsHomeDropdownOpen] = useState(false);

  const [cartCount, setCartCount] = useState(0);

  // Real-time Cart Count and user sync
  useEffect(() => {
    const updateUser = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(cart.length);
    };

    updateUser();
    updateCount();
    window.addEventListener("storage", updateUser);
    window.addEventListener("storage", updateCount);
    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  const navLinks = [
    { name: "Courses", href: "/courses" },
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Instructors", href: "/instructors" },
  ];

  // ── MULTI-LINK HOME SUB-MENU DATA (image_dc6a50.png Layout Links Array) ──
  const homeSubmenuLinks = [
    { label: "Main Layout", href: "/" },
    { label: "Online Course Hub", href: "/?view=online" },
    { label: "University Domain Portal", href: "/?view=university" },
    { label: "Business Academy Strategy", href: "/?view=business" },
    { label: "Yoga & Physical Wellness", href: "/?view=yoga" },
    { label: "Kitchen Craft & Cooking", href: "/?view=kitchen" },
    { label: "Language Academy Hub", href: "/?view=language" },
    { label: "Kindergarten Early Skill", href: "/?view=kindergarten" },
  ];

  return (
    <header className="w-full shadow-sm bg-white fixed top-0 z-50 overflow-visible">
      {/* --- TOP BAR --- */}
      <div className="bg-[#0D082C] text-gray-300 py-2 text-[12px] hidden xl:block">
        <div className="max-w-[1320px] mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-blue-500" /> 589 5th Ave, NY
              10024, USA
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={13} className="text-blue-500" /> contact@skillgro.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="cursor-pointer">
              English <ChevronDown size={10} className="inline" />
            </span>
            <span className="cursor-pointer">
              $-USD <ChevronDown size={10} className="inline" />
            </span>
          </div>
        </div>
      </div>

      {/* --- MAIN NAVBAR --- */}
      <div className="max-w-[1320px] mx-auto px-4 py-3 flex justify-between items-center bg-white">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 no-underline"
        >
          <div className="bg-[#1D4ED8] p-2 rounded-lg">
            <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rotate-45"></div>
            </div>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xl font-bold text-[#0D082C] leading-none">
              SkillGro
            </span>
            <span className="text-[9px] font-bold text-gray-400 uppercase mt-0.5">
              Grow Your Skills
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5 font-semibold text-[#0D082C] text-[14px]">
          {/* ── HOME INTERACTIVE DROPDOWN MATRIX CONTROLLER (image_dc6a50.png Integration) ── */}
          <div
            className="relative py-2"
            onMouseEnter={() => setIsHomeDropdownOpen(true)}
            onMouseLeave={() => setIsHomeDropdownOpen(false)}
          >
            <Link
              href="/"
              className="hover:text-blue-600 transition no-underline flex items-center gap-1"
            >
              Home{" "}
              <ChevronDown
                size={12}
                className={`transition-transform duration-200 ${isHomeDropdownOpen ? "rotate-180 text-blue-600" : "opacity-50"}`}
              />
            </Link>

            {/* Dynamic Dropdown List Layer */}
            {isHomeDropdownOpen && (
              <div className="absolute top-full left-0 bg-white border border-gray-100 rounded-2xl shadow-2xl py-3 w-[240px] text-left z-[99999] animate-in fade-in slide-in-from-top-2 duration-150">
                {homeSubmenuLinks.map((subItem, idx) => (
                  <Link
                    key={idx}
                    href={subItem.href}
                    onClick={() => setIsHomeDropdownOpen(false)}
                    className="block no-underline font-bold text-[13px] text-[#0D082C] px-5 py-2.5 hover:bg-[#F3F4FD] hover:text-[#5C51EF] transition-all"
                  >
                    {subItem.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Regular Navbar Links Maps */}
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition no-underline"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/ai-tutor"
            className="text-purple-600 font-bold no-underline"
          >
            ✨ AI Tutor
          </Link>
        </nav>

        {/* Search & Icons Area */}
        <div className="flex items-center gap-3 shrink-0">
          {/* SEARCH BAR */}
          <div className="hidden lg:flex items-center bg-[#F8FAFC] border border-gray-100 rounded-full px-3.5 py-1.5 w-[220px]">
            <Menu size={16} className="text-blue-600 mr-2 cursor-pointer" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-[13px] w-full outline-none text-gray-500"
            />
            <Search size={14} className="text-gray-400 cursor-pointer" />
          </div>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative p-2 bg-[#F8FAFC] rounded-full border border-gray-100 no-underline"
          >
            <ShoppingCart className="text-[#0D082C]" size={18} />
            <span className="absolute -top-1 -right-1 bg-yellow-400 text-[#0D082C] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">
              {cartCount}
            </span>
          </Link>

          {/* User Status Area Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-[#5C51EF] text-white rounded-full border border-gray-100 cursor-pointer hover:bg-[#4A40D4]"
            >
              <User size={18} />
              <span className="text-sm font-semibold">
                {user ? user.name.split(" ")[0] : "Account"}
              </span>
            </button>

            {isUserDropdownOpen && (
              <>
                <div
                  className="fixed inset-0"
                  onClick={() => setIsUserDropdownOpen(false)}
                ></div>
                <div className="absolute right-0 mt-3 w-44 bg-white border border-gray-100 shadow-xl rounded-lg py-2 z-50 animate-in fade-in zoom-in duration-200">
                  {user ? (
                    <>
                      <Link
                        href="/dashboard"
                        className="block px-5 py-2.5 text-[#0D082C] font-semibold hover:bg-gray-50 no-underline text-sm"
                        onClick={() => setIsUserDropdownOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.removeItem("accessToken");
                          localStorage.removeItem("user");
                          setUser(null);
                          setIsUserDropdownOpen(false);
                          window.location.href = "/signin";
                        }}
                        className="w-full text-left px-5 py-2.5 text-[#0D082C] font-semibold hover:bg-gray-50 text-sm"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/signin"
                        className="block px-5 py-2.5 text-[#0D082C] font-semibold hover:bg-gray-50 no-underline text-sm"
                        onClick={() => setIsUserDropdownOpen(false)}
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/signup"
                        className="block px-5 py-2.5 text-[#0D082C] font-semibold hover:bg-gray-50 no-underline text-sm"
                        onClick={() => setIsUserDropdownOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              </>
            )}
          </div>

          <button
            className="xl:hidden p-1.5"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
