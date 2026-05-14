"use client";
import { useState } from 'react';
import Link from 'next/link';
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
  ExternalLink
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/courses" },
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Instructors", href: "/instructors" },
  ];

  return (
    <header className="w-full shadow-sm bg-white fixed top-0 z-50 overflow-visible">
      {/* --- TOP BAR (Navy Blue) --- */}
      <div className="bg-[#0D082C] text-gray-300 py-2 text-[12px] hidden xl:block">
        <div className="max-w-[1320px] mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><MapPin size={13} className="text-blue-500" /> 589 5th Ave, NY 10024, USA</span>
            <span className="flex items-center gap-1.5"><Mail size={13} className="text-blue-500" /> contact@skillgro.com</span>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3 border-r border-gray-700 pr-5">
              <span className="opacity-80">Follow Us On :</span>
              <Globe size={13} className="cursor-pointer hover:text-white" />
              <ExternalLink size={13} className="cursor-pointer hover:text-white" />
              <Info size={13} className="cursor-pointer hover:text-white" />
            </div>
            <div className="flex items-center gap-4">
              <span className="cursor-pointer flex items-center gap-1">English <ChevronDown size={10} /></span>
              <span className="cursor-pointer flex items-center gap-1">$-USD <ChevronDown size={10} /></span>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN NAVBAR --- */}
      <div className="max-w-[1320px] mx-auto px-4 py-3 flex justify-between items-center bg-white">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 no-underline group">
          <div className="bg-[#1D4ED8] p-2 rounded-lg">
             <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rotate-45"></div>
             </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-[#0D082C] leading-none tracking-tight">SkillGro</span>
            <span className="text-[9px] font-bold text-gray-400 tracking-[0.1em] uppercase mt-0.5">Grow Your Skills</span>
          </div>
        </Link>

        {/* Navigation Links (Compact & Professional) */}
        <nav className="hidden xl:flex items-center gap-5 font-semibold text-[#0D082C] text-[14px]">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-blue-600 transition flex items-center gap-0.5 no-underline">
              {link.name} {link.name === "Home" && <ChevronDown size={12} className="opacity-50" />}
            </Link>
          ))}
          
          {/* More Dropdown */}
          <div className="relative group cursor-pointer flex items-center gap-0.5 hover:text-blue-600 transition">
            <span>More</span> <ChevronDown size={12} className="opacity-50" />
            <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl border rounded-md py-2 w-44 mt-2">
              <Link href="/faq" className="block px-4 py-2 hover:bg-gray-50 text-[#0D082C] no-underline">FAQ</Link>
              <Link href="/terms" className="block px-4 py-2 hover:bg-gray-50 text-[#0D082C] no-underline text-xs">Terms & Conditions</Link>
            </div>
          </div>

          {/* ✨ AI Tutor - More ke aage neatly adjusted */}
          <Link href="/ai-tutor" className="text-purple-600 hover:text-purple-800 transition no-underline flex items-center gap-1 ml-1">
            ✨ AI Tutor
          </Link>
        </nav>

        {/* Search & Icons Area */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center bg-[#F8FAFC] border border-gray-100 rounded-full px-3.5 py-1.5 w-[220px]">
             <Menu size={16} className="text-blue-600 mr-2 cursor-pointer" />
             <input 
               type="text" 
               placeholder="Search..." 
               className="bg-transparent text-[13px] w-full outline-none text-gray-500"
             />
             <Search size={14} className="text-gray-400 cursor-pointer" />
          </div>

          <div className="relative p-2 bg-[#F8FAFC] rounded-full cursor-pointer border border-gray-100">
            <ShoppingCart className="text-[#0D082C]" size={18} />
            <span className="absolute -top-1 -right-1 bg-yellow-400 text-[#0D082C] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">0</span>
          </div>

          <div className="p-2 bg-[#F8FAFC] rounded-full border border-gray-100 cursor-pointer">
            <User className="text-[#0D082C]" size={18} />
          </div>

          <button className="xl:hidden p-1.5" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden bg-white border-t absolute w-full left-0 shadow-lg p-5 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-[15px] font-bold text-[#0D082C] no-underline border-b border-gray-50 pb-2">
              {link.name}
            </Link>
          ))}
          <Link href="/ai-tutor" onClick={() => setIsOpen(false)} className="text-[15px] font-bold text-purple-600 no-underline py-1">✨ AI Tutor</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;