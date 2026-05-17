"use client";

import React, { useState } from "react";
import Link from "next/link";

// ── FAQ DATA ──
const faqsData = [
  { 
    q: "What kind of courses do you offer?", 
    a: "We offer a wide range of courses in various subjects, from business and technology to art and personal development. You can browse our extensive catalog to find a course that interests you." 
  },
  { 
    q: "Who are your instructors?", 
    a: "Our instructors are industry experts and professional leaders handpicked for their practical field experience, ensuring you get real-world skills." 
  },
  { 
    q: "How much do your courses cost?", 
    a: "We offer variable flexible course pricing from $50 to $300, including seasonal bundle discounts and select foundational modules completely free." 
  },
  { 
    q: "How does the online learning platform work?", 
    a: "Once enrolled, you gain continuous lifetime access to pre-recorded interactive HD videos, quiz matrix nodes, and professional course community channels." 
  }
];

// ── TESTIMONIALS DATA ──
const testimonialsData = [
  {
    name: "Emily S",
    text: "I had the pleasure of taking a course on social media marketing taught by Instructor Their expertise in the field was evident and their passion",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&h=150&fit=crop"
  },
  {
    name: "Alex J",
    text: "This platform has completely transformed my learning experience. The courses are well-structured, the content is top-notch, and the instructors are truly experts in their fields.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&fit=crop"
  },
  {
    name: "Sarah K",
    text: "I was hesitant about online learning at first, but this platform has completely changed my mind. The courses are well-organized and informative,",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&fit=crop"
  },
  {
    name: "Michael B",
    text: "Outstanding curriculum structure! I managed to upgrade my programming skills within weeks. Highly recommended for active engineering experts.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&fit=crop"
  },
  {
    name: "Jessica V",
    text: "The flexible hours and course price matched my schedule perfectly. Direct expert interaction made complex design frameworks super simple.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&fit=crop"
  }
];

export default function AboutUsPage() {
  // ── ALL HOOKS PLACED PROPERLY AT TOP LEVEL ──
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0); // FAQ state
  const [activeIndex, setActiveIndex] = useState(0);                 // Testimonial slider state

  const visibleCount = 3;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const getVisibleCards = () => {
    let items = [];
    for (let i = 0; i < visibleCount; i++) {
      const index = (activeIndex + i) % testimonialsData.length;
      items.push(testimonialsData[index]);
    }
    return items;
  };

  return (
    <>
      {/* ── SECTION 1: DESIGN HERO BREADCRUMB SLAB (image_639605.png Style) ── */}
      <div className="relative w-full bg-gradient-to-br from-[#F5F6FF] via-[#F3F4FD] to-[#EBEBFF] py-24 pt-36 text-left border-b border-gray-100 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[10%] w-[200px] h-[200px] bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: `radial-gradient(#5C51EF 1.2px, transparent 1.2px)`,
          backgroundSize: '20px 24px'
        }} />

        <div className="max-w-[1320px] mx-auto px-6 relative z-10 flex flex-col justify-center">
          <div className="flex items-center gap-3.5">
            <div className="w-1.5 h-10 bg-[#5C51EF] rounded-full shadow-[0_0_12px_rgba(92,81,239,0.3)]" />
            <h1 className="text-4xl md:text-5xl font-black text-[#0D082C] tracking-tight">
              About Us
            </h1>
          </div>
          
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-4 flex items-center gap-2">
            <Link href="/" className="no-underline text-gray-400 hover:text-[#5C51EF] transition-colors duration-200">
              Home
            </Link> 
            <span className="text-gray-300 font-normal text-sm select-none">&gt;</span> 
            <span className="text-[#5C51EF] bg-[#5C51EF]/10 px-3 py-1 rounded-full text-[11px] font-black shadow-sm">
              about us
            </span>
          </p>
        </div>
      </div>

      {/* ── SECTION 2: THOUSAND OF TOP COURSES NOW IN ONE PLACE (image_6395c2.jpg Style) ── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 relative flex justify-center items-center">
              <div className="relative w-[340px] h-[340px] md:w-[440px] md:h-[440px] rounded-full border border-dashed border-gray-200 p-6 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gray-50/50 relative overflow-visible flex items-end justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600" 
                    alt="Students Learning" 
                    className="w-[90%] h-[105%] object-cover rounded-[100px_100px_40px_40px] shadow-2xl mb-2 relative z-10"
                  />
                  <div className="absolute inset-0 m-auto w-16 h-16 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 z-20">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-[#5C51EF] border-b-[8px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 left-2 bg-white rounded-2xl p-4 shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-gray-100/80 z-20 flex flex-col items-start gap-2 max-w-[180px] text-left">
                <span className="text-sm font-black text-[#0D082C] leading-none">80k Enrolled Students</span>
                <div className="flex -space-x-2 overflow-hidden mt-1">
                  <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100" alt="user" />
                  <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100" alt="user" />
                  <img className="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100" alt="user" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 text-left space-y-6">
              <span className="bg-[#EBEBFF] text-[#5C51EF] text-xs font-black uppercase tracking-widest px-4 py-2 rounded-lg">
                Get More About Us
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-[#0D082C] leading-[1.15] tracking-tight">
                Thousand Of Top <span className="relative inline-block text-[#0D082C] z-10 px-2 py-0.5">Courses <span className="absolute inset-0 bg-[#FFB649] rounded-lg -z-10 -rotate-1" /></span> <br /> Now In One Place
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-[540px]">
                Discover a vast collection of top-rated courses, covering a wide range of subjects and taught by expert instructors. Whether you're looking to advance your career.
              </p>
              
              <div className="space-y-4 pt-4">
                {[
                  "The Most World Class Instructors",
                  "Access Your Class anywhere",
                  "Flexible Course Price"
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#FFB649] flex items-center justify-center shadow-md">
                      <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#0D082C]"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
                    </div>
                    <span className="font-extrabold text-[#0D082C] text-sm md:text-base opacity-90">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Link href="/courses" className="inline-flex items-center gap-2 bg-[#5C51EF] hover:bg-[#4338CA] text-white font-black text-sm px-8 py-4 rounded-full shadow-xl shadow-indigo-100 transition-all no-underline">
                  More Info →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 3: LEARNING JOURNEY STATS MODULE (image_eae017.png + image_6392be.png Style) ── */}
      <section className="bg-[#1D1B4D] py-24 overflow-hidden relative">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          
          <div className="mb-16">
            <span className="bg-white/10 text-white text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full backdrop-blur-sm">
              How We Start Journey
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-6 mb-4 tracking-tight">
              Start Your Learning Journey Today!
            </h2>
            <p className="text-gray-300 text-sm md:text-base max-w-[620px] mx-auto leading-relaxed opacity-75">
              Discover a World of Knowledge and Skills at Your Fingertips – Unlock Your Potential and Achieve Your Dreams with Our Comprehensive Learning Resources!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Learn with Experts", desc: "Elevate your learning. Trusted guidance, real results", iconPath: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" },
              { title: "Learn Anything", desc: "Master Any Skill. Unleash Your Potential and join the best", iconPath: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18c-2.305 0-4.408.867-6 2.292m0-14.25v14.25" },
              { title: "Get Online Certificate", desc: "Master in Demand Skills. Soon Get Certified Today", iconPath: "M9 12.75L11.25 15 15 9.75M21 12c0 4.556-3.694 8.25-8.25 8.25S4.5 16.556 4.5 12 8.194 3.75 12 a3.75M21 12c0-4.556-3.694-8.25-8.25-8.25S4.5 7.444 4.5 12" },
              { title: "E-mail Marketing", desc: "Grow Your Business. Reach New Customers", iconPath: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm rounded-[32px] p-8 border border-white/10 hover:bg-white hover:-translate-y-2 transition-all duration-300 group flex flex-col items-center text-center cursor-pointer">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:bg-[#5C51EF] group-hover:shadow-xl group-hover:shadow-indigo-500/30 transition-all duration-300">
                  <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d={feature.iconPath}/></svg>
                </div>
                <h4 className="text-white group-hover:text-[#0D082C] text-lg font-black transition-colors duration-200">{feature.title}</h4>
                <p className="text-gray-300 group-hover:text-gray-500 text-xs font-semibold mt-3 leading-relaxed transition-colors duration-200">{feature.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── SECTION 4: INTERACTIVE FAQ ACCORDION ENGINE (image_6392fc.jpg Style) ── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px]">
                <div className="absolute inset-0 animate-[spin_40s_linear_infinite] pointer-events-none opacity-80">
                  <svg viewBox="0 0 300 300" className="w-full h-full">
                    <defs><path id="textCirclePath" d="M 150,150 m -115,0 a 115,115 0 1,1 230,0 a 115,115 0 1,1 -230,0"/></defs>
                    <text fontSize="10" fill="#0D082C" fontFamily="sans-serif" fontWeight="800" letterSpacing="4.5">
                      <textPath href="#textCirclePath">* EDUCATION * SYSTEM * CAN * MAKE * CHANGE </textPath>
                    </text>
                  </svg>
                </div>
                
                <div className="absolute inset-6 rounded-full overflow-hidden border-4 border-[#0D082C] bg-[#FFB649]/20 flex items-end justify-center shadow-xl">
                  <div className="absolute top-12 left-10 w-[140px] h-[140px] bg-[#FFB649] rounded-full -z-10 opacity-70 blur-xs" />
                  <img 
                    src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&h=500&fit=crop&crop=top" 
                    alt="World Pro Instructor" 
                    className="relative z-10 w-[80%] h-[95%] object-cover object-top rounded-b-full"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 text-left space-y-6">
              <span className="bg-[#EBEBFF] text-[#5C51EF] text-xs font-black uppercase tracking-widest px-4 py-2 rounded-lg">
                FAQs
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-[#0D082C] leading-tight tracking-tight">
                Start Learning From World's Pro <br /> Instructors
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[500px]">
                Groove's intuitive shared inbox makes it easy for team members to organize, prioritize and. In this episode.
              </p>

              <div className="pt-4 space-y-3.5 max-w-[620px]">
                {faqsData.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div 
                      key={idx} 
                      className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                        isOpen ? "border-[#5C51EF]/40 bg-[#F8F9FF] shadow-sm" : "border-gray-200 bg-white"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-5 text-left border-none bg-transparent font-black text-sm md:text-base text-[#0D082C] hover:text-[#5C51EF] transition-colors cursor-pointer select-none"
                      >
                        <span>{faq.q}</span>
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-lg flex-shrink-0 transition-all duration-300 ${
                          isOpen ? "bg-[#5C51EF] text-white border-[#5C51EF] rotate-90" : "text-gray-400 border-gray-200 bg-white"
                        }`}>
                          {isOpen ? "−" : "+"}
                        </div>
                      </button>
                      
                      <div className={`transition-all duration-300 ease-in-out ${
                        isOpen ? "max-h-[200px] border-t border-gray-100 p-5 pt-4" : "max-h-0 opacity-0 pointer-events-none"
                      }`}>
                        <p className="text-gray-500 text-xs md:text-sm leading-relaxed m-0">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 5: HIGH-END TESTIMONIAL SLIDER SECTION (image_6238a6.png Same-to-Same) ── */}
      <section className="py-24 bg-white select-none overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          
          <div className="mb-14 relative">
            <span className="bg-[#EBEBFF] text-[#5C51EF] text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full shadow-sm">
              Our Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[#0D082C] mt-6 mb-4 tracking-tight">
              What Students Think And Say <br /> About Us
            </h2>
            <p className="text-gray-400 text-sm md:text-base font-medium max-w-[500px] mx-auto leading-relaxed">
              genuine feedback from our students about their experiences with our teaching
            </p>
            <div className="w-1.5 h-1.5 bg-[#5C51EF] rounded-full mx-auto mt-4" />
          </div>

          <div className="relative max-w-[1320px] mx-auto flex items-center justify-between gap-4 py-6 px-2">
            
            {/* LEFT ARROW BUTTON */}
            <button 
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-[#5C51EF] text-white flex items-center justify-center border-none shadow-lg shadow-indigo-500/20 cursor-pointer hover:bg-[#4338CA] hover:-translate-x-1 active:translate-x-0 transition-all z-20 flex-shrink-0"
            >
              <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>
            </button>

            {/* TESTIMONIAL CARDS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full transition-all duration-500 ease-in-out">
              {getVisibleCards().map((item, index) => (
                <div 
                  key={index} 
                  className="bg-[#F8F9FF] border border-gray-100/60 rounded-[32px] p-8 text-left shadow-[0_4px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_45px_rgba(92,81,239,0.06)] hover:-translate-y-1 transition-all duration-300 relative flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-md flex-shrink-0">
                          <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-lg font-black text-[#0D082C] tracking-tight">{item.name}</h4>
                          <div className="flex items-center gap-0.5 text-amber-400 text-sm mt-1">
                            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-[#5C51EF]/10 flex-shrink-0 select-none">
                        <svg width="45" height="45" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                      </div>
                    </div>
                    
                    <p className="text-gray-500 font-medium text-sm leading-relaxed before:content-['“'] after:content-['”'] italic">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT ARROW BUTTON */}
            <button 
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-[#5C51EF] text-white flex items-center justify-center border-none shadow-lg shadow-indigo-500/20 cursor-pointer hover:bg-[#4338CA] hover:translate-x-1 active:translate-x-0 transition-all z-20 flex-shrink-0"
            >
              <svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>
            </button>

          </div>
        </div>
      </section>
    </>
  );
}