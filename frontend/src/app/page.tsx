"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Play,
  Code2,
  TrendingUp,
  Monitor,
  Briefcase,
  PenTool,
  Megaphone,
  ArrowLeft,
  ArrowRight,
  Music,
  CircleDollarSign,
  Star,
  Heart,
  ShoppingCart,
  CheckCircle,
} from "lucide-react";

const categories = [
  { name: "Development", count: 7, icon: <Code2 size={32} /> },
  { name: "Business", count: 12, icon: <TrendingUp size={32} /> },
  { name: "IT & Software", count: 7, icon: <Monitor size={32} /> },
  { name: "Productivity", count: 8, icon: <Briefcase size={32} /> },
  { name: "Design", count: 7, icon: <PenTool size={32} /> },
  { name: "Marketing", count: 9, icon: <Megaphone size={32} /> },
  { name: "Music", count: 13, icon: <Music size={32} /> },
  { name: "Finance", count: 7, icon: <CircleDollarSign size={32} /> },
];

const courses = [
  { id: 1, title: "Modern Front-End Development with js", category: "Development", instructor: "Ethan Granger", price: 51, rating: 5, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600", tab: "Development" },
  { id: 2, title: "Artificial Intelligence and Machine", category: "IT & Software", instructor: "Mark Davenport", price: 168, rating: 5, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600", tab: "IT & Software" },
  { id: 3, title: "DevOps Automation with Jenkins and Ansible", category: "Business", instructor: "Josiah Bean", price: 183, rating: 5, image: "https://images.unsplash.com/photo-1667372333374-9d4458385831?q=80&w=600", tab: "Business" },
  { id: 4, title: "UX/UI Design: Creating Intuitive User Experiences", category: "Design", instructor: "Elizabeth", price: 187, rating: 5, image: "https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=600", tab: "Design" },
  { id: 5, title: "Advanced React and Next.js Bootcamp", category: "Development", instructor: "Sophia Miller", price: 120, rating: 4.9, image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=600", tab: "Development" },
  { id: 6, title: "Complete Digital Marketing Strategy", category: "Business", instructor: "Daniel Brooks", price: 145, rating: 4.8, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600", tab: "Business" },
  { id: 7, title: "Cyber Security and Ethical Hacking", category: "IT & Software", instructor: "Chris Evans", price: 199, rating: 5, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600", tab: "IT & Software" },
  { id: 8, title: "Creative Graphic Design Masterclass", category: "Design", instructor: "Olivia Smith", price: 135, rating: 4.9, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600", tab: "Design" },
  { id: 9, title: "Master Time Management and Productivity", category: "Productivity", instructor: "James Walker", price: 89, rating: 4.9, image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600", tab: "Productivity" },
  { id: 10, title: "Remote Work Productivity Blueprint", category: "Productivity", instructor: "Emma Johnson", price: 110, rating: 5.0, image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=600", tab: "Productivity" },
];

const tabs = ["All Courses", "Development", "Business", "IT & Software", "Productivity", "Design"];

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const courseScrollRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("All Courses");
  
  // States for Toast Notification
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const filteredCourses = activeTab === "All Courses" 
    ? courses 
    : courses.filter((course) => course.tab === activeTab);

  const handleAddToCart = (courseTitle: string) => {
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const updatedCart = [...existingCart, { title: courseTitle }];
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    
    // Signal Navbar
    window.dispatchEvent(new Event('storage'));
    
    // UI Notification logic (No more alert!)
    setToastMsg(`${courseTitle} has been added!`);
    setShowToast(true);
    
    // Auto-hide after 3 seconds
    setTimeout(() => setShowToast(false), 3000);
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  const courseScroll = (direction: "left" | "right") => {
    if (courseScrollRef.current) {
      const { scrollLeft, clientWidth } = courseScrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      courseScrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* PROFESSIONAL TOAST NOTIFICATION */}
      {showToast && (
        <div className="fixed bottom-10 right-10 z-[9999] animate-in fade-in slide-in-from-right-10 duration-300">
          <div className="bg-[#0D082C] text-white px-6 py-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-l-4 border-[#FFB649] flex items-center gap-4">
            <div className="bg-[#FFB649] p-2 rounded-full">
              <CheckCircle size={20} className="text-[#0D082C]" />
            </div>
            <div>
              <p className="font-bold text-sm">Success!</p>
              <p className="text-gray-400 text-xs">{toastMsg}</p>
            </div>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <main className="relative w-full min-h-[600px] bg-[#F3F4FD] overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-6 pt-20 pb-16 lg:pt-32 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
            <div>
              <h1 className="text-[40px] md:text-[56px] font-extrabold text-[#0D082C] leading-[1.1] tracking-tight">
                Never Stop <span className="relative inline-block px-4 py-1 ml-1 text-white z-10">
                  <span className="absolute inset-0 bg-[#FFB649] -rotate-2 rounded-lg -z-10"></span>
                  Learning
                </span>
                <br /> Life Never Stop Teaching
              </h1>
              <p className="mt-6 text-gray-500 text-lg max-w-[480px]">
                Every teaching and learning journey is unique. Following we'll help guide your way.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link href="/courses" className="bg-[#5C51EF] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-[#4A40D4] transition-all no-underline">
                  Check Our Courses →
                </Link>
                <button className="flex items-center gap-3 bg-transparent border-none cursor-pointer">
                  <div className="w-12 h-12 bg-[#FFB649] rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110">
                    <Play size={20} fill="black" />
                  </div>
                  <span className="font-bold text-[#0D082C] text-sm text-left">Watch Our<br />Class Demo</span>
                </button>
              </div>
            </div>
            <div className="relative flex justify-center">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000" alt="Hero" className="w-full max-w-[500px] rounded-3xl shadow-2xl" />
            </div>
          </div>
        </div>
      </main>

      {/* CATEGORIES SECTION */}
      <section className="py-24 bg-white overflow-visible">
        <div className="max-w-[1320px] mx-auto px-4 relative overflow-visible">
          <div className="text-center mb-16">
            <span className="bg-[#EBEBFF] text-[#5C51EF] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider">Trending Categories</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0D082C] mt-6 leading-tight">Top Category We Have</h2>
          </div>
          <div className="relative px-4 overflow-visible">
            <button onClick={() => scroll("left")} className="absolute left-[-15px] top-1/2 -translate-y-1/2 z-[100] w-12 h-12 bg-[#FFB649] rounded-full flex items-center justify-center shadow-lg hover:bg-[#ffa726] transition-all border-none cursor-pointer"><ArrowLeft size={24} /></button>
            <button onClick={() => scroll("right")} className="absolute right-[-15px] top-1/2 -translate-y-1/2 z-[100] w-12 h-12 bg-[#FFB649] rounded-full flex items-center justify-center shadow-lg hover:bg-[#ffa726] transition-all border-none cursor-pointer"><ArrowRight size={24} /></button>
            <div className="bg-[#F8F9FF] rounded-[100px] py-16 px-10 relative overflow-visible shadow-sm">
              <div ref={scrollRef} className="flex gap-12 overflow-x-auto scroll-smooth no-scrollbar py-10 -my-10 overflow-visible" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
                {categories.map((cat, index) => (
                  <Link key={index} href={`/courses?category=${cat.name.toLowerCase()}`} className="flex-none w-[180px] flex flex-col items-center group cursor-pointer no-underline outline-none overflow-visible">
                    <div className="w-32 h-32 rounded-full bg-white border border-gray-100 flex items-center justify-center relative transition-all duration-500 z-10 group-hover:bg-[#5C51EF] group-hover:border-transparent group-hover:shadow-[0_25px_50px_rgba(92,81,239,0.4)] group-hover:-translate-y-8">
                      <div className="text-gray-400 group-hover:text-white transition-colors duration-300">{cat.icon}</div>
                    </div>
                    <div className="text-center mt-6 z-20">
                      <h3 className="font-bold text-[#0D082C] text-base group-hover:text-[#5C51EF] transition-colors duration-300">{cat.name}</h3>
                      <p className="text-gray-400 text-sm mt-1">({cat.count})</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COURSES SECTION */}
      <section className="py-24 bg-[#F8F9FF] overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4">
          <div className="text-center mb-14">
            <span className="bg-[#EBEBFF] text-[#5C51EF] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider">Top Class Courses</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0D082C] mt-6">Explore Our Worlds Featured Courses</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-16 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold transition-all relative border-none bg-transparent cursor-pointer ${
                  activeTab === tab ? "text-[#5C51EF]" : "text-gray-400 hover:text-[#5C51EF]"
                }`}
              >
                {tab}
                <div className={`absolute bottom-0 left-0 h-[3px] bg-[#5C51EF] rounded-full transition-all duration-300 ${activeTab === tab ? "w-full" : "w-0"}`}></div>
              </button>
            ))}
          </div>

          <div className="relative">
            <button onClick={() => courseScroll("left")} className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-[#5C51EF] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#4338CA] transition-all"><ArrowLeft size={24} /></button>
            <button onClick={() => courseScroll("right")} className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-[#5C51EF] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#4338CA] transition-all"><ArrowRight size={24} /></button>

            <div ref={courseScrollRef} className="flex gap-7 overflow-x-auto scroll-smooth no-scrollbar pb-4" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <div key={course.id} className="min-w-[320px] max-w-[320px] group bg-white rounded-[28px] p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex-shrink-0">
                    <div className="relative overflow-hidden rounded-2xl">
                      <img src={course.image} alt={course.title} className="w-full h-[220px] object-cover group-hover:scale-110 transition-transform duration-700" />
                      <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 transition-all border-none"><Heart size={18} /></button>
                    </div>
                    <div className="pt-5">
                      <div className="flex items-center justify-between mb-4">
                        <span className="bg-[#F1F0FF] text-[#5C51EF] text-[11px] font-bold px-3 py-1 rounded-full uppercase">{course.category}</span>
                        <div className="flex items-center gap-1 text-[#FFB649] text-sm font-bold"><Star size={15} fill="#FFB649" /> {course.rating.toFixed(1)}</div>
                      </div>
                      <Link href={`/courses/${course.id}`} className="no-underline">
                        <h3 className="text-[22px] font-extrabold text-[#0D082C] hover:text-[#5C51EF] transition-colors line-clamp-2 min-h-[60px] text-left">{course.title}</h3>
                      </Link>
                      <p className="mt-4 text-gray-500 text-sm text-left">By <span className="font-bold text-[#0D082C]">{course.instructor}</span></p>
                      <div className="mt-6 pt-5 border-t border-dashed border-gray-200 flex items-center justify-between">
                        <button 
                          onClick={() => handleAddToCart(course.title)}
                          className="bg-[#FFB649] hover:bg-[#ffae00] text-[#0D082C] font-bold py-3 px-5 rounded-full text-sm transition-all shadow-[0_6px_0px_#00000030] hover:translate-y-[-2px] flex items-center gap-2 border-none cursor-pointer"
                        >
                          Add To Cart <ArrowRight size={16} />
                        </button>
                        <span className="text-[28px] font-black text-[#5C51EF]">${course.price}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="w-full text-center py-20 text-gray-400 font-bold">No courses found in this category.</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}