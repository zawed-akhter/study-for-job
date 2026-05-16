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
  CheckCircle,
  ChevronUp,
} from "lucide-react";






// ── StatItem Component (scroll animation ke saath) ──
function StatItem({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          let start = 0;
          const step = target / (1800 / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { start = target; clearInterval(timer); }
            setCount(Math.round(start));
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started, target]);

  return (
    <div ref={ref} className="relative text-center py-4 px-6 [&:not(:last-child)]:after:content-[''] [&:not(:last-child)]:after:absolute [&:not(:last-child)]:after:right-0 [&:not(:last-child)]:after:top-[10%] [&:not(:last-child)]:after:h-[80%] [&:not(:last-child)]:after:w-px [&:not(:last-child)]:after:bg-white/25">
      <p className="text-4xl md:text-5xl font-extrabold text-white">
        {count >= 1000 ? count.toLocaleString() : count}{suffix}
      </p>
      <p className="text-white/80 text-sm mt-2 font-medium">{label}</p>
    </div>
  );
}




// Professional Social Icons SVGs
const SocialIcons = {
  Facebook: () => <svg fill="currentColor" viewBox="0 0 24 24" className="w-3 h-3"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  Twitter: () => <svg fill="currentColor" viewBox="0 0 24 24" className="w-3 h-3"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>,
  Linkedin: () => <svg fill="currentColor" viewBox="0 0 24 24" className="w-3 h-3"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z"/></svg>,
  Github: () => <svg fill="currentColor" viewBox="0 0 24 24" className="w-3 h-3"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
};

// ... Categories and Courses logic (same as before)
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
];

const tabs = ["All Courses", "Development", "Business", "IT & Software", "Productivity", "Design"];






// ── FAQ Questions & Answers Data ──
// Yahan apne questions aur answers edit karo
const faqs = [
  { 
    q: "What kind of courses do you offer?",       // Question
    a: "We offer a wide range of courses including Development, Design, Business, IT & Software, Marketing, Music, and Finance — all taught by expert instructors."  // Answer
  },
  { 
    q: "Who are your instructors?",                // Question
    a: "Our instructors are industry professionals handpicked for their expertise, bringing real-world knowledge to every course."  // Answer
  },
  { 
    q: "How much do your courses cost?",           // Question
    a: "Course prices range from $50 to $200. We also offer bundle deals, seasonal discounts, and free preview lessons."  // Answer
  },
  { 
    q: "How does the online learning platform work?",  // Question
    a: "Once enrolled, you get lifetime access to videos and resources. Learn at your own pace on any device."  // Answer
  },
  // ── Naya FAQ add karna ho to yahan copy-paste karo ──
  // { q: "Apna question yahan likho?", a: "Apna answer yahan likho." },
];

// ── FAQ Accordion Component ──
// Ek waqt mein sirf ek answer open hota hai
function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null); // null = sab band

  return (
    <div>
      {faqs.map((faq, i) => (
        <div key={i} className="border-b border-gray-200">

          {/* ── Question Button ── */}
          <button
            onClick={() => setOpen(open === i ? null : i)} // same click = band karo, alag = kholo
            className="w-full flex justify-between items-center py-4 text-left text-sm font-semibold text-[#0D082C] hover:text-[#5C51EF] bg-transparent border-none cursor-pointer transition-colors"
          >
            {faq.q}

            {/* Arrow icon — open hone par blue + rotate hota hai */}
            <span className={`w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-sm transition-all flex-shrink-0 ${
              open === i 
                ? "bg-[#5C51EF] text-white border-[#5C51EF] rotate-90"  // active state
                : "text-gray-400"                                          // default state
            }`}>
              ›
            </span>
          </button>

          {/* ── Answer (sirf tab dikhega jab open ho) ── */}
          {open === i && (
            <p className="text-sm text-gray-500 leading-relaxed pb-4">{faq.a}</p>
          )}

        </div>
      ))}
    </div>
  );
}





export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const courseScrollRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("All Courses");
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const filteredCourses = activeTab === "All Courses" ? courses : courses.filter((course) => course.tab === activeTab);

  const handleAddToCart = (course: any) => {
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    localStorage.setItem('cart', JSON.stringify([...existingCart, course]));
    window.dispatchEvent(new Event('storage'));
    setToastMsg(`${course.title} added to cart!`);
    setShowToast(true);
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
      {/* TOAST NOTIFICATION */}
      {showToast && (
        <div className="fixed bottom-10 right-10 z-[9999] animate-in fade-in slide-in-from-right-10 duration-300">
          <div className="bg-[#0D082C] text-white px-6 py-4 rounded-2xl shadow-2xl border-l-4 border-[#FFB649] flex items-center gap-4">
            <CheckCircle size={20} className="text-[#FFB649]" />
            <p className="font-bold text-sm">{toastMsg}</p>
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <main className="relative w-full min-h-[600px] bg-[#F3F4FD] overflow-hidden pt-20">
        <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-20 text-left flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="text-[40px] md:text-[56px] font-extrabold text-[#0D082C] leading-[1.1]">
                Never Stop <span className="relative inline-block px-4 py-1 ml-1 text-white z-10">
                  <span className="absolute inset-0 bg-[#FFB649] -rotate-2 rounded-lg -z-10"></span>
                  Learning
                </span>
                <br /> Life Never Stop Teaching
              </h1>
              <p className="mt-6 text-gray-500 text-lg max-w-[480px]">Every teaching and learning journey is unique. Following we'll help guide your way.</p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Link href="/courses" className="bg-[#5C51EF] text-white px-8 py-4 rounded-full font-bold shadow-lg no-underline hover:bg-[#4338CA] transition-all">Check Our Courses →</Link>
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-12 h-12 bg-[#FFB649] rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"><Play size={20} fill="black" /></div>
                  <span className="font-bold text-[#0D082C] text-sm">Watch Our<br />Class Demo</span>
                </div>
              </div>
            </div>
            <div className="flex-1 relative flex justify-center">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000" alt="Hero" className="w-full max-w-[500px] rounded-3xl shadow-2xl" />
            </div>
        </div>
      </main>

      {/* CATEGORIES SECTION */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-[1320px] mx-auto px-4">
          <span className="bg-[#EBEBFF] text-[#5C51EF] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider">Trending Categories</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0D082C] mt-6">Top Category We Have</h2>
          <div className="relative mt-16 px-4">
            <button onClick={() => scroll("left")} className="absolute left-[-15px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-[#FFB649] rounded-full flex items-center justify-center shadow-lg border-none cursor-pointer hover:bg-yellow-500 transition-all"><ArrowLeft size={24} /></button>
            <button onClick={() => scroll("right")} className="absolute right-[-15px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-[#FFB649] rounded-full flex items-center justify-center shadow-lg border-none cursor-pointer hover:bg-yellow-500 transition-all"><ArrowRight size={24} /></button>
            <div className="bg-[#F8F9FF] rounded-[100px] py-16 px-10 overflow-hidden shadow-sm">
              <div ref={scrollRef} className="flex gap-12 overflow-x-auto scroll-smooth no-scrollbar py-10 -my-10" style={{ scrollbarWidth: "none" }}>
                {categories.map((cat, index) => (
                  <Link key={index} href={`/courses?category=${cat.name.toLowerCase()}`} className="flex-none w-[180px] flex flex-col items-center group no-underline">
                    <div className="w-32 h-32 rounded-full bg-white border border-gray-100 flex items-center justify-center transition-all group-hover:bg-[#5C51EF] group-hover:text-white group-hover:scale-110 shadow-sm">{cat.icon}</div>
                    <h3 className="font-bold text-[#0D082C] group-hover:text-[#5C51EF] mt-6">{cat.name}</h3>
                    <p className="text-gray-400 text-sm">({cat.count})</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="py-24 bg-[#F8F9FF] text-center">
        <div className="max-w-[1320px] mx-auto px-4">
          <span className="bg-[#EBEBFF] text-[#5C51EF] px-5 py-2 rounded-full text-xs font-bold uppercase">Top Class Courses</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0D082C] mt-6">Explore Our Featured Courses</h2>
          <div className="flex flex-wrap justify-center gap-8 mt-12 mb-16 border-b border-gray-200">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-4 text-sm font-bold border-none bg-transparent cursor-pointer transition-all ${activeTab === tab ? "text-[#5C51EF] border-b-2 border-[#5C51EF]" : "text-gray-400"}`}>{tab}</button>
            ))}
          </div>
          <div className="relative">
             <div ref={courseScrollRef} className="flex gap-7 overflow-x-auto scroll-smooth no-scrollbar pb-10" style={{ scrollbarWidth: "none" }}>
              {filteredCourses.map((course) => (
                <div key={course.id} className="min-w-[320px] max-w-[320px] group bg-white rounded-[28px] p-4 border border-gray-100 hover:shadow-2xl transition-all flex-shrink-0 text-left">
                  <div className="relative overflow-hidden rounded-2xl h-[220px]">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="pt-5 px-2">
                    <h3 className="text-lg font-extrabold text-[#0D082C] line-clamp-2 min-h-[50px]">{course.title}</h3>
                    <p className="mt-4 text-gray-500 text-sm">By <span className="font-bold text-[#0D082C]">{course.instructor}</span></p>
                    <div className="mt-6 pt-5 border-t border-dashed flex items-center justify-between">
                      <button onClick={() => handleAddToCart(course)} className="bg-[#FFB649] hover:bg-yellow-500 font-bold py-3 px-5 rounded-full text-sm flex items-center gap-2 border-none cursor-pointer transition-all">Add To Cart <ArrowRight size={16} /></button>
                      <span className="text-2xl font-black text-[#5C51EF]">${course.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INSTRUCTORS SECTION - image_69b2f8.jpg Style */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1320px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-4">
              <span className="bg-[#EBEBFF] text-[#5C51EF] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider">Skilled Introduce</span>
              <h2 className="text-[42px] font-extrabold text-[#0D082C] mt-6 leading-[1.1]">Our Top Class & Expert Instructors In One Place</h2>
              <p className="text-gray-500 mt-6 text-lg leading-relaxed max-w-[360px]">Combines the ideas of empowered learning and top-tier instruction for students.</p>
              <Link href="/instructors" className="inline-flex items-center gap-2 bg-[#5C51EF] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-blue-200 no-underline mt-10 hover:bg-[#4338CA] transition-all">See All Instructors <ArrowRight size={20} /></Link>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-8">
              {[
                { 
                  name: "Jason Thorne", role: "Developer", 
                  img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&h=400&fit=crop",
                  socials: { fb: "#", tw: "#", li: "#", gh: "#" } 
                },
                { 
                  name: "Mark Davenport", role: "Developer", 
                  img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&h=400&fit=crop",
                  socials: { fb: "#", tw: "#", li: "#", gh: "#" } 
                },
                { 
                  name: "Ethan Granger", role: "Developer", 
                  img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&h=400&fit=crop",
                  socials: { fb: "#", tw: "#", li: "#", gh: "#" } 
                },
                { 
                  name: "Lucas Hale", role: "Instructor", 
                  img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&h=400&fit=crop",
                  socials: { fb: "#", tw: "#", li: "#", gh: "#" } 
                }
              ].map((ins, index) => (
                <div key={index} className="flex items-center gap-6 group">
                  <div className="w-[140px] h-[140px] rounded-full overflow-hidden border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-transform group-hover:scale-105 duration-500 flex-shrink-0">
                    <img src={ins.img} alt={ins.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0D082C] group-hover:text-[#5C51EF] transition-colors">{ins.name}</h3>
                    <p className="text-[#5C51EF] font-semibold text-sm mt-1">{ins.role}</p>
                    <div className="flex items-center gap-1 mt-2 mb-4">
                        <Star size={14} fill="#FFB649" className="text-[#FFB649]" /> 
                        <span className="text-gray-400 text-xs font-bold">5.0 Ratings</span>
                    </div>
                    {/* Social Links - You can add actual URLs in 'ins.socials' above */}
                    <div className="flex gap-2">
                      <Link href={ins.socials.fb} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#5C51EF] hover:text-white transition-all cursor-pointer"><SocialIcons.Facebook /></Link>
                      <Link href={ins.socials.tw} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#5C51EF] hover:text-white transition-all cursor-pointer"><SocialIcons.Twitter /></Link>
                      <Link href={ins.socials.li} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#5C51EF] hover:text-white transition-all cursor-pointer"><SocialIcons.Linkedin /></Link>
                      <Link href={ins.socials.gh} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#5C51EF] hover:text-white transition-all cursor-pointer"><SocialIcons.Github /></Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="fixed bottom-8 right-8 z-[100]"><button className="bg-[#5C51EF] text-white p-3 rounded-lg shadow-2xl cursor-pointer border-none hover:-translate-y-1 transition-all"><ChevronUp size={24} /></button></div>
      </section>



      {/* ── STATS SECTION ── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1320px] mx-auto px-4">
          <div className="bg-[#2d2b7a] rounded-[20px] py-14 px-10 grid grid-cols-2 md:grid-cols-4 gap-0">
            <StatItem target={3000} suffix="+" label="Active Students" />
            <StatItem target={800}  suffix="+" label="Faculty Courses"  />
            <StatItem target={100}  suffix="+" label="Best Professors"   />
            <StatItem target={50}   suffix="+" label="Award Achieved"    />
          </div>
        </div>
      </section>




      {/* ── FAQ SECTION ── */}
<section className="py-24 bg-[#eef0f8]">
  <div className="max-w-[1320px] mx-auto px-4">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

      {/* Left — Circular Image */}
      <div className="flex items-center justify-center">
        <div className="relative w-[300px] h-[300px]">
          <span className="absolute w-[10px] h-[10px] bg-[#5C51EF] rounded-full top-[48%] -left-2 z-10" />
          <span className="absolute w-[6px] h-[6px] bg-[#5C51EF] rounded-full bottom-[18%] -right-1 z-10" />
          <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full">
            <defs>
              <path id="tc" d="M 150,150 m -118,0 a 118,118 0 1,1 236,0 a 118,118 0 1,1 -236,0"/>
            </defs>
            <text fontSize="11" fill="#0d082c" fontFamily="sans-serif" fontWeight="600" letterSpacing="4">
              <textPath href="#tc">* EDUCATION * SYSTEM * CAN * MAKE * CHANGE</textPath>
            </text>
          </svg>
          <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-[#1a1a3e] bg-[#f5e27a] flex items-end justify-center">
            <div className="absolute top-5 left-7 w-[110px] h-[110px] bg-[#f5e27a] rounded-[60%_40%_70%_30%/50%_60%_40%_50%]" />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=500&fit=crop&crop=top"
              alt="Instructor"
              className="relative z-10 w-[85%] object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Right — FAQ Accordion */}
      <div>
        <span className="inline-block border border-gray-300 text-gray-500 text-xs px-4 py-1 rounded-full mb-4">FAQs</span>
        <h2 className="text-4xl font-extrabold text-[#0D082C] leading-[1.2] mb-3">
          Start Learning From World's Pro<br />Instructors
        </h2>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-[420px]">
          Groove's intuitive shared inbox makes it easy for team members to organize, prioritize and. In this episode.
        </p>
        <FAQAccordion />
      </div>
    </div>
  </div>
</section>





<section className="bg-[#27256b] py-20 overflow-hidden">
  <div className="max-w-[1320px] mx-auto px-4">

    {/* ── Badge + Title + Subtitle ── */}
    <div className="text-center mb-14 relative">
      <span className="bg-[#5C51EF] text-white text-xs font-bold px-5 py-2 rounded-full">
        How We Start Journey
      </span>
      <span className="absolute w-[9px] h-[9px] bg-[#6c63ff] rounded-full left-[22%] top-[60%] animate-pulse" />
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-5 mb-4">
        Start Your Learning Journey Today!
      </h2>
      <p className="text-white/55 text-sm max-w-[480px] mx-auto leading-relaxed">
        Discover a World of Knowledge and Skills at Your Fingertips – Unlock Your Potential and
        Achieve Your Dreams with Our Comprehensive Learning Resources!
      </p>
    </div>

    {/* ── 4 Feature Icons with HOVER ── */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 max-w-[900px] mx-auto">

      {/* Learn with Experts */}
      <div className="flex flex-col items-center gap-4 text-center group cursor-pointer">
        <div className="transition-all duration-300 transform group-hover:-translate-y-2">
          <svg width="70" height="70" viewBox="0 0 70 70" fill="none" className="transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(168,159,245,0.5)]">
            <circle cx="35" cy="22" r="9" stroke="white" strokeWidth="1.8"/>
            <circle cx="18" cy="28" r="6.5" stroke="white" strokeWidth="1.8"/>
            <circle cx="52" cy="28" r="6.5" stroke="white" strokeWidth="1.8"/>
            <path d="M10 54c0-8 9-13 25-13s25 5 25 13" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M4 56c0-5 5-8 14-10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M66 56c0-5-5-8-14-10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M26 58l3-3 5 5 9-11" stroke="#a89ff5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors duration-300"/>
          </svg>
        </div>
        <div>
          <p className="text-white font-bold text-base transition-colors group-hover:text-[#a89ff5]">Learn with Experts</p>
          <p className="text-white/50 text-xs leading-relaxed mt-1 px-4">Elevate your learning. Trusted guidance, real results</p>
        </div>
      </div>

      {/* Learn Anything */}
      <div className="flex flex-col items-center gap-4 text-center group cursor-pointer">
        <div className="transition-all duration-300 transform group-hover:-translate-y-2">
          <svg width="70" height="70" viewBox="0 0 70 70" fill="none" className="transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(168,159,245,0.5)]">
            <rect x="9" y="12" width="46" height="32" rx="4" stroke="white" strokeWidth="1.8"/>
            <path d="M28 22l16 6-16 6V22z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(255,255,255,0.12)"/>
            <path d="M26 56h18M35 44v12" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="54" cy="50" r="8" fill="#27256b" stroke="white" strokeWidth="1.8"/>
            <path d="M51 50l2.5 2.5 4.5-5" stroke="#a89ff5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors duration-300"/>
          </svg>
        </div>
        <div>
          <p className="text-white font-bold text-base transition-colors group-hover:text-[#a89ff5]">Learn Anything</p>
          <p className="text-white/50 text-xs leading-relaxed mt-1 px-4">Master Any Skill. Unleash Your Potential and join the best</p>
        </div>
      </div>

      {/* Get Online Certificate */}
      <div className="flex flex-col items-center gap-4 text-center group cursor-pointer">
        <div className="transition-all duration-300 transform group-hover:-translate-y-2">
          <svg width="70" height="70" viewBox="0 0 70 70" fill="none" className="transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(168,159,245,0.5)]">
            <rect x="8" y="18" width="46" height="30" rx="4" stroke="white" strokeWidth="1.8"/>
            <path d="M18 30h26M18 37h18" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="54" cy="52" r="8" fill="#27256b" stroke="white" strokeWidth="1.8"/>
            <path d="M51 52l2.5 2.5 4.5-5" stroke="#a89ff5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors duration-300"/>
            <path d="M26 18v-5a9 9 0 0118 0v5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <p className="text-white font-bold text-base transition-colors group-hover:text-[#a89ff5]">Get Online Certificate</p>
          <p className="text-white/50 text-xs leading-relaxed mt-1 px-4">Master In Demand Skills. Soon Get Certified Today</p>
        </div>
      </div>

      {/* E-mail Marketing */}
      <div className="flex flex-col items-center gap-4 text-center group cursor-pointer">
        <div className="transition-all duration-300 transform group-hover:-translate-y-2">
          <svg width="70" height="70" viewBox="0 0 70 70" fill="none" className="transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(168,159,245,0.5)]">
            <rect x="8" y="16" width="46" height="34" rx="4" stroke="white" strokeWidth="1.8"/>
            <path d="M8 26l23 14 23-14" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M46 12l5 5-5 5M56 15H42" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="54" cy="54" r="8" fill="#27256b" stroke="white" strokeWidth="1.8"/>
            <path d="M51 54l2.5 2.5 4.5-5" stroke="#a89ff5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors duration-300"/>
          </svg>
        </div>
        <div>
          <p className="text-white font-bold text-base transition-colors group-hover:text-[#a89ff5]">E-mail Marketing</p>
          <p className="text-white/50 text-xs leading-relaxed mt-1 px-4">Grow Your Business. Reach New Customers</p>
        </div>
      </div>

    </div>

    {/* ── Join Cards with HOVER ── */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-gray-100 rounded-2xl overflow-hidden shadow-2xl">

      {/* Instructor Card */}
      <div className="bg-white group transition-all duration-500 hover:bg-gray-50 flex items-end gap-6 px-8 pt-6 relative overflow-hidden">
        <div className="relative w-[130px] flex-shrink-0 self-end transition-transform duration-500 group-hover:scale-105">
          <div className="absolute bottom-0 left-2 w-[110px] h-[110px] bg-[#f5c842] rounded-full z-0 opacity-80 group-hover:scale-110 transition-all duration-500" />
          <div className="absolute -top-2 left-6 flex gap-1 z-10 animate-bounce">
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 0l1.5 6.5L16 8l-6.5 1.5L8 16l-1.5-6.5L0 8l6.5-1.5z" fill="#f5c842"/></svg>
          </div>
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=280&h=350&fit=crop&crop=top"
            alt="Instructor"
            className="relative z-10 w-full object-cover object-top grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <div className="pb-10 flex-1">
          <h3 className="text-2xl font-black text-[#0D082C] mb-3 group-hover:text-[#5C51EF] transition-colors">Become a Instructor</h3>
          <p className="text-gray-400 text-[13px] leading-relaxed mb-6 max-w-[240px]">
            Join our team to inspire students, share your knowledge, and shape the future.
          </p>
          <Link href="/register?role=instructor" className="no-underline inline-block transform transition-all duration-300 hover:scale-105">
            <button className="bg-[#5C51EF] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#4338CA] shadow-lg hover:shadow-indigo-500/40 transition-all">
              Join Now →
            </button>
          </Link>
        </div>
      </div>

      {/* Student Card */}
      <div className="bg-white group transition-all duration-500 hover:bg-gray-50 flex items-end gap-6 px-8 pt-6 relative overflow-hidden border-l border-gray-50">
        <div className="relative w-[130px] flex-shrink-0 self-end transition-transform duration-500 group-hover:scale-105">
          <div className="absolute bottom-0 left-2 w-[110px] h-[110px] bg-[#f5c842] rounded-full z-0 opacity-80 group-hover:scale-110 transition-all duration-500" />
          <div className="absolute -top-2 left-6 flex gap-1 z-10 animate-bounce delay-75">
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 0l1.5 6.5L16 8l-6.5 1.5L8 16l-1.5-6.5L0 8l6.5-1.5z" fill="#f5c842"/></svg>
          </div>
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=280&h=350&fit=crop&crop=top"
            alt="Student"
            className="relative z-10 w-full object-cover object-top grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <div className="pb-10 flex-1">
          <h3 className="text-2xl font-black text-[#0D082C] mb-3 group-hover:text-[#5C51EF] transition-colors">Become a Student</h3>
          <p className="text-gray-400 text-[13px] leading-relaxed mb-6 max-w-[240px]">
            Unlock your potential by joining our vibrant learning community.
          </p>
          <Link href="/signin" className="no-underline inline-block transform transition-all duration-300 hover:scale-105">
            <button className="bg-[#5C51EF] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-[#4338CA] shadow-lg hover:shadow-indigo-500/40 transition-all">
              Join Now →
            </button>
          </Link>
        </div>
      </div>

    </div>
  </div>
</section>



{/* ── LATEST NEWS FEED SECTION (image_c3659a.jpg Style - Anti-Error Version) ── */}
<section className="py-24 bg-[#F8F9FF]">
  <div className="max-w-[1320px] mx-auto px-4">
    
    {/* ── Section Title & Header ── */}
    <div className="text-center mb-16 relative">
      <div className="inline-block bg-[#EBEBFF] text-[#5C51EF] text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full mb-5">
        News & Blogs
      </div>
      <h2 className="text-4xl md:text-5xl font-black text-[#0D082C] tracking-tight mb-4">
        Our Latest News Feed
      </h2>
      <p className="text-gray-400 text-sm md:text-base font-medium max-w-[520px] mx-auto leading-relaxed">
        Dont Miss Stay Updated with the Latest Articles and Insights
      </p>
      
      {/* Small decorative dot exactly under the title paragraph like image */}
      <div className="w-1.5 h-1.5 bg-[#5C51EF] rounded-full mx-auto mt-4" />
    </div>

    {/* ── Cards Grid Layout ── */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        {
          id: 1,
          tag: "Evaluation",
          title: "Top Classroom Resources for Teachers",
          date: "04 Jun, 2024",
          author: "Admin",
          image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600",
        },
        {
          id: 2,
          tag: "Education",
          title: "Latest Research in Educational Technology",
          date: "04 Jun, 2024",
          author: "Admin",
          image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600",
        },
        {
          id: 3,
          tag: "Strategies",
          title: "Promoting Health and Wellbeing in Schools",
          date: "04 Jun, 2024",
          author: "Admin",
          image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600",
        },
        {
          id: 4,
          tag: "Involvement",
          title: "Effective Evaluation Techniques for Teachers",
          date: "04 Jun, 2024",
          author: "Admin",
          image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600",
        },
      ].map((blog) => (
        <Link
          key={blog.id}
          href="/blog"
          className="block no-underline bg-white rounded-[24px] p-4 border border-gray-100/80 shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
        >
          {/* Thumbnail Container */}
          <div className="relative overflow-hidden rounded-[18px] h-[190px] mb-5">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Badge Tag */}
            <span className="absolute top-3 left-3 bg-[#5C51EF] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg shadow-sm">
              {blog.tag}
            </span>
          </div>

          {/* Metadata Info */}
          <div className="flex items-center gap-4 text-gray-400 text-[11px] font-bold mb-3 uppercase tracking-wider">
            {/* Inline Custom Calendar SVG Icon */}
            <div className="flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#5C51EF]"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              <span>{blog.date}</span>
            </div>
            {/* Inline Custom User SVG Icon */}
            <div className="flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#5C51EF]"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <span>by {blog.author}</span>
            </div>
          </div>

          {/* Title Description */}
          <h3 className="text-[17px] font-extrabold text-[#0D082C] leading-snug group-hover:text-[#5C51EF] transition-colors duration-200 line-clamp-2 h-[48px]">
            {blog.title}
          </h3>
        </Link>
      ))}
    </div>

  </div>
</section>


      
    </>
  );
}