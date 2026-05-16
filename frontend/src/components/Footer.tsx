import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B0A26] pt-20 text-left relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/5">
        
        {/* Column 1 - Brand Identity info */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="#5C51EF" strokeWidth="2.5" className="w-5 h-5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black text-white leading-none tracking-tight">SkillGro</span>
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Grow Your Skills</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-[280px]">
            We offer a wide range of courses in various subjects, from business and technology to art and personal development.
          </p>
          <div className="text-gray-400 text-xs space-y-2 font-medium">
            <p>4408 Norma Lane Shreveport, LA 71101</p>
            <p className="text-white font-bold mt-1">+1 (106) 882-8138</p>
          </div>
        </div>

        {/* Column 2 - Quick Navigation links */}
        <div>
          <h4 className="text-white text-base font-black tracking-wide mb-6 relative">
            Useful Links
            <div className="w-6 h-[2px] bg-[#5C51EF] rounded-full absolute -bottom-2 left-0" />
          </h4>
          <ul className="list-none p-0 m-0 space-y-3.5 font-bold text-sm">
            <li><Link href="/" className="text-gray-400 no-underline hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/courses" className="text-gray-400 no-underline hover:text-white transition-colors">Courses</Link></li>
            <li><Link href="/blog" className="text-gray-400 no-underline hover:text-white transition-colors">Blog</Link></li>
            <li><Link href="/about" className="text-gray-400 no-underline hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="text-gray-400 no-underline hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3 - Enterprise info columns */}
        <div>
          <h4 className="text-white text-base font-black tracking-wide mb-6 relative">
            Our Company
            <div className="w-6 h-[2px] bg-[#5C51EF] rounded-full absolute -bottom-2 left-0" />
          </h4>
          <ul className="list-none p-0 m-0 space-y-3.5 font-bold text-sm">
            <li><Link href="/contact" className="text-gray-400 no-underline hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link href="/privacy" className="text-gray-400 no-underline hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="text-gray-400 no-underline hover:text-white transition-colors">Terms and Conditions</Link></li>
            <li><Link href="/signin" className="text-gray-400 no-underline hover:text-white transition-colors">Become Teacher</Link></li>
            <li><Link href="/instructors" className="text-gray-400 no-underline hover:text-white transition-colors">All Instructors</Link></li>
          </ul>
        </div>

        {/* Column 4 - Integration and Contact Connect hooks */}
        <div className="space-y-6">
          <h4 className="text-white text-base font-black tracking-wide mb-6 relative">
            Get In Touch
            <div className="w-6 h-[2px] bg-[#5C51EF] rounded-full absolute -bottom-2 left-0" />
          </h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            If you need any kind of help you can know us on socials or mail us
          </p>
          
          {/* Brand Social Matrix Inline SVGs */}
          <div className="flex gap-4 text-gray-400">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z"/></svg></a>
            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.556 0 8.25-3.694 8.25-8.25S16.556 3.75 12 3.75 3.75 7.444 3.75 12c0 1.932.662 3.71 1.77 5.127L4.5 21l3.966-.992a8.214 8.214 0 003.534.242z"/></svg></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93 whitesmoke.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/><path fill="white" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
          </div>

          {/* Mobile Native Application CTA Stores */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className="bg-[#14123A] border border-white/5 rounded-xl px-4 py-2 flex items-center gap-2.5 no-underline hover:bg-[#1C1A4E] transition-all max-w-[145px]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white"><path d="M3 5.25c0-.414.336-.75.75-.75h16.5c.414 0 .75.336.75.75v13.5c0 .414-.336.75-.75.75H3.75a.75.75 0 01-.75-.75V5.25z"/></svg>
              <div className="flex flex-col text-left"><span className="text-[8px] text-gray-400 font-bold uppercase leading-none">Get It On</span><span className="text-xs text-white font-black mt-0.5 leading-none">Google Play</span></div>
            </a>
            <a href="https://apple.com" target="_blank" rel="noopener noreferrer" className="bg-[#14123A] border border-white/5 rounded-xl px-4 py-2 flex items-center gap-2.5 no-underline hover:bg-[#1C1A4E] transition-all max-w-[145px]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.64.73-1.2 1.87-1.05 2.97 1.12.09 2.25-.57 2.98-1.4z"/></svg>
              <div className="flex flex-col text-left"><span className="text-[8px] text-gray-400 font-bold uppercase leading-none">Download On The</span><span className="text-xs text-white font-black mt-0.5 leading-none">Apple Store</span></div>
            </a>
          </div>
        </div>
      </div>

      {/* Sub Footer Copyright Bar */}
      <div className="w-full bg-[#08071F] py-6 font-semibold text-xs text-gray-500">
        <div className="max-w-[1320px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2010-2024 skillgro.com. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-gray-500 no-underline hover:text-white transition-colors">Privacy Policy</Link>
            <span className="text-white/10">|</span>
            <Link href="/terms" className="text-gray-500 no-underline hover:text-white transition-colors">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}