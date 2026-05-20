"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

// ── EXTENSIVE 24-COURSE REALISTIC DATA STREAM ──
const ALL_COURSES_DATA = [
  // --- BUSINESS CATEGORY ---
  { id: 1, title: "Cybersecurity for Small Businesses: Best Practices", category: "Business", lang: "English", priceType: "Paid", level: "Beginner", price: 147, img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=500", rating: 5.0, author: "Barclay Mcpherson" },
  { id: 3, title: "Project Management Fundamentals: Agile", category: "Business", lang: "Hindi", priceType: "Paid", level: "Expert", price: 174, img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=500", rating: 5.0, author: "Adrian Pierce" },
  { id: 25, title: "Business Strategy & Scaling Frameworks", category: "Business", lang: "English", priceType: "Paid", level: "Intermediate", price: 130, img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=500", rating: 4.9, author: "Lucas Hale" },

  // --- DEVELOPMENT CATEGORY ---
  { id: 2, title: "Entrepreneurial Mindset: Cultivating Innovation", category: "Development", lang: "English", priceType: "Paid", level: "Intermediate", price: 50, img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500", rating: 5.0, author: "Elizabeth" },
  { id: 8, title: "Python Basics for Absolute Beginners", category: "Development", lang: "Hindi", priceType: "Free", level: "Beginner", price: 0, img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=500", rating: 5.0, author: "Ethan Granger" },
  { id: 15, title: "Advanced React & Next.js Production Bootcamp", category: "Development", lang: "English", priceType: "Paid", level: "Expert", price: 160, img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=500", rating: 4.9, author: "Sophia Miller" },
  { id: 22, title: "Data Structures & Algorithms in Java", category: "Development", lang: "English", priceType: "Paid", level: "Expert", price: 135, img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=500", rating: 4.9, author: "Sophia Miller" },

  // --- DESIGN CATEGORY ---
  { id: 4, title: "Creative Writing Workshop: Finding Your Voice", category: "Design", lang: "Arabic", priceType: "Paid", level: "Beginner", price: 136, img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=500", rating: 5.0, author: "Barclay Mcpherson" },
  { id: 11, title: "UX/UI Design: Creating Intuitive Experiences", category: "Design", lang: "Portuguese", priceType: "Paid", level: "Intermediate", price: 187, img: "https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=600", rating: 5.0, author: "Elizabeth" },
  { id: 18, title: "Figma Prototyping Systems & UI Components", category: "Design", lang: "English", priceType: "Paid", level: "Intermediate", price: 110, img: "https://images.unsplash.com/photo-1618788372246-79faff0c3742?q=80&w=500", rating: 4.9, author: "Elizabeth" },

  // --- FINANCE CATEGORY ---
  { id: 5, title: "Financial Literacy: Managing Your Finances", category: "Finance", lang: "English", priceType: "Paid", level: "Intermediate", price: 146, img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=500", rating: 5.0, author: "Josiah Bean" },
  { id: 9, title: "Corporate Finance Principles & Risk Valuation", category: "Finance", lang: "English", priceType: "Paid", level: "Expert", price: 125, img: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=500", rating: 4.8, author: "Josiah Bean" },
  { id: 14, title: "Stock Market Trading Frameworks for Beginners", category: "Finance", lang: "Hindi", priceType: "Free", level: "Beginner", price: 0, img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=500", rating: 4.7, author: "Josiah Bean" },
  { id: 20, title: "Crypto Assets & Blockchain Infrastructure", category: "Finance", lang: "English", priceType: "Paid", level: "Expert", price: 185, img: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=500", rating: 4.8, author: "Josiah Bean" },

  // --- IT & SOFTWARE CATEGORY ---
  { id: 7, title: "Cloud Computing & AWS Architecture Essentials", category: "IT & Software", lang: "English", priceType: "Paid", level: "Intermediate", price: 199, img: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=500", rating: 4.9, author: "Mark Davenport" },
  { id: 13, title: "Ethical Hacking & Network Penetration Testing", category: "IT & Software", lang: "English", priceType: "Paid", level: "Expert", price: 249, img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=500", rating: 5.0, author: "Lucas Hale" },
  { id: 16, title: "Linux Command Line & System Administration", category: "IT & Software", lang: "English", priceType: "Free", level: "Beginner", price: 0, img: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=500", rating: 5.0, author: "Mark Davenport" },
  { id: 19, title: "Introduction to Artificial Intelligence & ML", category: "IT & Software", lang: "English", priceType: "Paid", level: "Beginner", price: 299, img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600", rating: 5.0, author: "Mark Davenport" },

  // --- MARKETING CATEGORY ---
  { id: 10, title: "Content Marketing Strategy: Engaging Audiences", category: "Marketing", lang: "English", priceType: "Paid", level: "Beginner", price: 193, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500", rating: 5.0, author: "Mark Davenport" },
  { id: 17, title: "Search Engine Optimization (SEO) Masterclass", category: "Marketing", lang: "Arabic", priceType: "Paid", level: "Intermediate", price: 89, img: "https://images.unsplash.com/photo-1571844307560-f5bb88de09b9?q=80&w=500", rating: 4.6, author: "Adrian Pierce" },
  { id: 21, title: "Social Media Growth Hacks & Ad Campaigns", category: "Marketing", lang: "Hindi", priceType: "Free", level: "Intermediate", price: 0, img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=500", rating: 5.0, author: "Ethan Granger" },

  // --- MUSIC CATEGORY ---
  { id: 6, title: "Music Theory Essentials: Understanding Harmony", category: "Music", lang: "French", priceType: "Free", level: "Expert", price: 0, img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=500", rating: 5.0, author: "Elizabeth" },
  { id: 24, title: "Piano Chords Mastery: Learn Scales Smoothly", category: "Music", lang: "English", priceType: "Paid", level: "Intermediate", price: 95, img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=500", rating: 4.9, author: "Elizabeth" },

  // --- PRODUCTIVITY CATEGORY ---
  { id: 12, title: "Effective Time Management for Professionals", category: "Productivity", lang: "English", priceType: "Paid", level: "Expert", price: 92, img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=600", rating: 5.0, author: "Mark Davenport" },
  { id: 23, title: "Personal Branding & Speed Reading Assets", category: "Productivity", lang: "Francais", priceType: "Paid", level: "Beginner", price: 65, img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=500", rating: 4.5, author: "Lucas Hale" }
];

function CoursesContent() {
  const searchParams = useSearchParams();
  const searchQueryUrl = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [displayedCourses, setDisplayedCourses] = useState<typeof ALL_COURSES_DATA>([]);
  const [totalFilteredCount, setTotalFilteredCount] = useState<number>(0);
  const [totalPagesCount, setTotalPagesCount] = useState<number>(1);

  const COURSES_PER_PAGE = 6;

  // ── FIXED FUNCTION: REAL-TIME GLOBAL INTERACTIVE CART HANDLER ──
  const handleAddToCart = (course: any) => {
    if (typeof window !== "undefined") {
      const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
      
      // Formatting key to support matching parameters on your CartPage (e.g. image vs img mapping)
      const courseWithNormalizedImage = {
        ...course,
        image: course.img // Cart Page uses 'item.image'
      };

      const isAlreadyInCart = existingCart.some((item: any) => item.id === course.id);
      
      if (isAlreadyInCart) {
        alert(`"${course.title}" is already in your cart!`);
        return;
      }

      localStorage.setItem("cart", JSON.stringify([...existingCart, courseWithNormalizedImage]));
      
      // Emitting storage event to sync count badge down the pipeline instantly
      window.dispatchEvent(new Event("storage"));
      alert(`Added "${course.title}" to cart successfully! 🚀`);
    }
  };

  // ── FILTER SYSTEM SYNC ENGINE ──
  useEffect(() => {
    let result = ALL_COURSES_DATA;

    // 0. Global Navbar Input Text Query Filter Verification
    if (searchQueryUrl.trim() !== "") {
      result = result.filter(c => c.title.toLowerCase().includes(searchQueryUrl.toLowerCase()));
    }

    // 1. Category Radio Node Context 
    if (selectedCategory !== "All") {
      result = result.filter(c => c.category === selectedCategory);
    }

    // 2. Languages Multiple Node Choice Checkbox 
    if (selectedLanguages.length > 0) {
      result = result.filter(c => selectedLanguages.includes(c.lang));
    }

    // 3. Free vs Paid Node Checklist 
    if (selectedPrices.length > 0) {
      result = result.filter(c => selectedPrices.includes(c.priceType));
    }

    // 4. Skill Levels Array Matching Matrix 
    if (selectedLevels.length > 0) {
      result = result.filter(c => selectedLevels.includes(c.level));
    }

    const filteredLength = result.length;
    setTotalFilteredCount(filteredLength);

    const calculatedPages = Math.ceil(filteredLength / COURSES_PER_PAGE) || 1;
    setTotalPagesCount(calculatedPages);

    let activePage = currentPage;
    if (currentPage > calculatedPages) {
      activePage = 1;
      setCurrentPage(1);
    }

    const startIndex = (activePage - 1) * COURSES_PER_PAGE;
    setDisplayedCourses(result.slice(startIndex, startIndex + COURSES_PER_PAGE));
  }, [selectedCategory, selectedLanguages, selectedPrices, selectedLevels, currentPage, searchQueryUrl]);

  const handleFilterChange = (type: string, value: string, isChecked: boolean, state: string[], setState: React.Dispatch<React.SetStateAction<string[]>>) => {
    setCurrentPage(1);
    if (type === "radio") {
      setSelectedCategory(value);
    } else {
      if (isChecked) {
        setState([...state, value]);
      } else {
        setState(state.filter(item => item !== value));
      }
    }
  };

  return (
    <>
      {/* ── HIGH-END DESIGN BREADCRUMB HEADER SLAB ── */}
      <div className="relative w-full bg-gradient-to-br from-[#F5F6FF] via-[#F3F4FD] to-[#EBEBFF] py-20 pt-36 text-left border-b border-gray-100 overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[400px] h-[400px] bg-gradient-to-tr from-[#5C51EF]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[250px] h-[250px] bg-gradient-to-br from-[#FFB649]/10 to-transparent rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: `radial-gradient(#5C51EF 1.5px, transparent 1.5px), radial-gradient(#5C51EF 1.5px, #F3F4FD 1.5px)`,
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px'
        }} />
        <div className="max-w-[1320px] mx-auto px-6 relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3.5">
              <div className="w-1.5 h-9 bg-[#5C51EF] rounded-full shadow-[0_0_10px_rgba(92,81,239,0.4)]" />
              <h1 className="text-4xl md:text-5xl font-black text-[#0D082C] tracking-tight">Courses</h1>
            </div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-4 flex items-center gap-2">
              <Link href="/" className="no-underline text-gray-400 hover:text-[#5C51EF] transition-colors duration-200">Home</Link>
              <span className="text-gray-300 font-normal text-sm select-none">&gt;</span>
              <span className="text-[#5C51EF] bg-[#5C51EF]/10 px-3 py-1 rounded-full text-[11px] font-black shadow-sm">Courses</span>
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-white/50 px-5 py-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="w-2.5 h-2.5 bg-[#5C51EF] rounded-full animate-pulse" />
            <span className="text-xs font-extrabold text-[#0D082C] tracking-wide uppercase opacity-80">Explore & Learn</span>
          </div>
        </div>
      </div>

      {/* CORE CONTROL DESKTOP PANEL WORKSPACE GRID */}
      <div className="max-w-[1320px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* ── SIDEBAR SELECTION SYSTEM PANEL (3 COLS) ── */}
          <div className="lg:col-span-3 space-y-8 sticky top-28">
            {/* Categories */}
            <div className="bg-[#F8F9FF] border border-gray-100/80 rounded-[24px] p-6 text-left">
              <h3 className="text-[#0D082C] font-black text-lg mb-5 border-b pb-2 border-gray-200/60">Categories</h3>
              <div className="space-y-3.5">
                {["All", "Business", "Design", "Development", "Finance", "IT & Software", "Marketing", "Music", "Productivity"].map((cat) => (
                  <label key={cat} className="flex items-center gap-3 font-semibold text-gray-500 text-sm cursor-pointer select-none hover:text-[#5C51EF] transition-colors">
                    <input 
                      type="radio" 
                      name="categoryFilter" 
                      checked={selectedCategory === cat}
                      onChange={() => handleFilterChange("radio", cat, true, [], () => {})}
                      className="w-4 h-4 accent-[#5C51EF] cursor-pointer" 
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="bg-[#F8F9FF] border border-gray-100/80 rounded-[24px] p-6 text-left">
              <h3 className="text-[#0D082C] font-black text-lg mb-5 border-b pb-2 border-gray-200/60">Language</h3>
              <div className="space-y-3.5">
                {["All Language", "English", "Hindi", "Arabic", "Francais", "Portuguese"].map((lang) => (
                  <label key={lang} className="flex items-center gap-3 font-semibold text-gray-500 text-sm cursor-pointer select-none hover:text-[#5C51EF] transition-colors">
                    <input 
                      type="checkbox" 
                      checked={lang === "All Language" ? selectedLanguages.length === 0 : selectedLanguages.includes(lang)}
                      onChange={(e) => lang === "All Language" ? (setCurrentPage(1), setSelectedLanguages([])) : handleFilterChange("checkbox", lang, e.target.checked, selectedLanguages, setSelectedLanguages)}
                      className="w-4 h-4 accent-[#5C51EF] rounded cursor-pointer" 
                    />
                    {lang}
                  </label>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="bg-[#F8F9FF] border border-gray-100/80 rounded-[24px] p-6 text-left">
              <h3 className="text-[#0D082C] font-black text-lg mb-5 border-b pb-2 border-gray-200/60">Price</h3>
              <div className="space-y-3.5">
                {["All Price", "Free", "Paid"].map((pr) => (
                  <label key={pr} className="flex items-center gap-3 font-semibold text-gray-500 text-sm cursor-pointer select-none hover:text-[#5C51EF] transition-colors">
                    <input 
                      type="checkbox" 
                      checked={pr === "All Price" ? selectedPrices.length === 0 : selectedPrices.includes(pr)}
                      onChange={(e) => pr === "All Price" ? (setCurrentPage(1), setSelectedPrices([])) : handleFilterChange("checkbox", pr, e.target.checked, selectedPrices, setSelectedPrices)}
                      className="w-4 h-4 accent-[#5C51EF] rounded cursor-pointer" 
                    />
                    {pr}
                  </label>
                ))}
              </div>
            </div>

            {/* Skill Level */}
            <div className="bg-[#F8F9FF] border border-gray-100/80 rounded-[24px] p-6 text-left">
              <h3 className="text-[#0D082C] font-black text-lg mb-5 border-b pb-2 border-gray-200/60">Skill level</h3>
              <div className="space-y-3.5">
                {["All Levels", "Beginner", "Intermediate", "Expert"].map((lvl) => (
                  <label key={lvl} className="flex items-center gap-3 font-semibold text-gray-500 text-sm cursor-pointer select-none hover:text-[#5C51EF] transition-colors">
                    <input 
                      type="checkbox" 
                      checked={lvl === "All Levels" ? selectedLevels.length === 0 : selectedLevels.includes(lvl)}
                      onChange={(e) => lvl === "All Levels" ? (setCurrentPage(1), setSelectedLevels([])) : handleFilterChange("checkbox", lvl, e.target.checked, selectedLevels, setSelectedLevels)}
                      className="w-4 h-4 accent-[#5C51EF] rounded cursor-pointer" 
                    />
                    {lvl}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* ── MAIN STREAM CARD GRID ── */}
          <div className="lg:col-span-9 space-y-10">
            <div className="w-full flex items-center justify-between text-sm font-bold text-gray-400">
              <span>Total {totalFilteredCount} Courses Found</span>
              <div className="flex items-center gap-2">
                <span>Sort by:</span>
                <select className="border border-gray-200 rounded-lg px-3 py-1.5 bg-white font-bold text-[#0D082C] outline-none cursor-pointer text-xs">
                  <option>Latest To Old</option>
                </select>
              </div>
            </div>

            {displayedCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                {displayedCourses.map((course) => (
                  <div key={course.id} className="bg-white border border-gray-100/90 rounded-[24px] p-4 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_45px_rgba(92,81,239,0.08)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
                    <div>
                      <div className="relative overflow-hidden rounded-[18px] h-[175px] mb-4 bg-gray-50">
                        <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-[#5C51EF] text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-sm">
                          {course.category}
                        </span>
                        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-yellow-500 font-bold text-[11px] px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
                          ★ {course.rating.toFixed(1)}
                        </span>
                      </div>
                      <h4 className="text-base font-black text-[#0D082C] leading-snug line-clamp-2 h-[44px] group-hover:text-[#5C51EF] transition-colors duration-200">
                        {course.title}
                      </h4>
                      <p className="text-gray-400 text-xs font-semibold mt-2 mb-4">By <span className="text-gray-600 font-bold">{course.author}</span></p>
                    </div>

                    <div className="pt-4 border-t border-dashed border-gray-100 flex items-center justify-between mt-auto">
                      <button 
                        onClick={() => handleAddToCart(course)}
                        className="bg-[#FFB649] hover:bg-yellow-500 text-[#0D082C] font-black text-xs px-4 py-2.5 rounded-xl border-none transition-all shadow-[0_4px_0px_#00000015] active:translate-y-[2px] cursor-pointer"
                      >
                        Add To Cart 
                      </button>
                      <span className="text-xl font-black text-[#5C51EF]">
                        {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full text-center py-24 bg-gray-50 rounded-[32px] border border-dashed border-gray-200 font-bold text-gray-400">
                No courses matches the current active filter combinations.
              </div>
            )}

            {/* ── PAGINATION SYSTEM ── */}
            {totalFilteredCount > 0 && (
              <div className="w-full flex justify-center items-center gap-2 pt-10">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="w-9 h-9 rounded-lg border border-gray-200/80 bg-white text-gray-400 font-bold flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  &lt;
                </button>
                
                {Array.from({ length: Math.min(8, totalPagesCount) }, (_, idx) => idx + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`w-9 h-9 rounded-lg font-black text-sm transition-all border-none cursor-pointer flex items-center justify-center ${
                      currentPage === pageNumber 
                        ? "bg-[#5C51EF] text-white shadow-md shadow-indigo-100" 
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200/70"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}

                <button 
                  onClick={() => setCurrentPage(prev => Math.min(totalPagesCount, prev + 1))}
                  disabled={currentPage === totalPagesCount}
                  className="w-9 h-9 rounded-lg border border-gray-200/80 bg-white text-gray-400 font-bold flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  &gt;
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 font-bold text-gray-400">Loading Content Pipeline...</div>}>
      <CoursesContent />
    </Suspense>
  );
}