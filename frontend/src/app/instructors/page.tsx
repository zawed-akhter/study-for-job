"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

// ── DATA MATRIX: ALL 9 INDIAN TUTORS REALISTIC GLOBAL LAYOUT CONTEXT DATASET ──
const INDIAN_MENTORS_LIST = [
  {
    id: 1,
    name: "Rohan Sharma",
    role: "Full-Stack Developer",
    coursesCount: 10,
    rating: "5.0 Ratings",
    email: "rohan.sharma@skillgro.in",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300",
    bio: "Senior Full-Stack Engineer with a vast array of knowledge in front-end and back-end architectures. Specializes in building high-throughput microservices, progressive React native systems, and robust database optimizations.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://rohansharma.dev",
    },
    experience: [
      {
        date: "06 Jun, 2024 - Present",
        company: "Google India",
        role: "Senior Developer",
      },
      {
        date: "12 Jan, 2022 - 04 Jun, 2024",
        company: "Amazon Web Services",
        role: "SDE-2",
      },
      {
        date: "15 Aug, 2020 - 10 Jan, 2022",
        company: "Microsoft Bangalore",
        role: "Developer",
      },
    ],
    education: [
      {
        date: "2018 - 2020",
        degree: "Master of Technology (M.Tech)",
        institute: "IIT Bombay",
      },
      {
        date: "2014 - 2018",
        degree: "Bachelor of Technology (B.Tech)",
        institute: "NIT Trichy",
      },
    ],
    myCourses: [
      {
        id: 101,
        title: "Artificial Intelligence in Business",
        category: "SEO",
        price: 138.0,
        img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=400",
        author: "Rohan Sharma",
      },
      {
        id: 102,
        title: "Retirement Planning: Securing Your Future",
        category: "Management",
        price: 110.0,
        img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400",
        author: "Rohan Sharma",
      },
      {
        id: 103,
        title: "Content Marketing Strategy: Engaging Audiences",
        category: "SEO",
        price: 193.0,
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400",
        author: "Rohan Sharma",
      },
    ],
  },
  {
    id: 2,
    name: "Aman Verma",
    role: "DevOps Engineer",
    coursesCount: 10,
    rating: "5.0 Ratings",
    email: "aman.verma@skillgro.in",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300",
    bio: "DevOps Specialist focused on automated infrastructure provisioning, multi-cloud Kubernetes networking scaling, cloud security controls deployment, and accelerated zero-downtime integration deployment tracks.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://amanverma.io",
    },
    experience: [
      {
        date: "2023 - Present",
        company: "RedHat India",
        role: "DevOps Cloud Architect",
      },
      {
        date: "2021 - 2023",
        company: "Wipro Technologies",
        role: "Cloud Infra Systems Engineer",
      },
    ],
    education: [
      {
        date: "2016 - 2020",
        degree: "B.Tech in Computer Science",
        institute: "DTU Delhi",
      },
    ],
    myCourses: [
      {
        id: 201,
        title: "Kubernetes Infrastructure Architecture Pro",
        category: "DevOps",
        price: 249.0,
        img: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=400",
        author: "Aman Verma",
      },
    ],
  },
  {
    id: 3,
    name: "Lucas Hale",
    role: "UI/UX Instructor",
    coursesCount: 9,
    rating: "5.0 Ratings",
    email: "lucas.hale@skillgro.in",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300",
    bio: "Global interface designer focused on user research methodologies, advanced Figma design system structures, behavioral application interaction engineering, and cross-platform design audits.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://lucashale.com",
    },
    experience: [
      {
        date: "2022 - Present",
        company: "Adobe Systems India",
        role: "Principal UX Lead",
      },
      {
        date: "2019 - 2022",
        company: "Flipkart Design Hub",
        role: "Senior Interaction Designer",
      },
    ],
    education: [
      {
        date: "2015 - 2019",
        degree: "Bachelor of Design (B.Des)",
        institute: "IIT Guwahati",
      },
    ],
    myCourses: [
      {
        id: 301,
        title: "Advanced Wireframing & Prototyping Systems",
        category: "Design",
        price: 115.0,
        img: "https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=400",
        author: "Lucas Hale",
      },
    ],
  },
  {
    id: 4,
    name: "Barclay Mcpherson",
    role: "Chartered Accountant",
    coursesCount: 9,
    rating: "5.0 Ratings",
    email: "barclay.mc@skillgro.in",
    img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=300",
    bio: "Corporate financial consultant specializing in regulatory compliance matrices, complex startup tax routing optimization, structured asset valuation protocols, and enterprise audits.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://barclayfinance.com",
    },
    experience: [
      {
        date: "2020 - Present",
        company: "Deloitte India",
        role: "Lead Advisory Partner",
      },
      {
        date: "2016 - 2020",
        company: "KPMG Bangalore",
        role: "Senior Tax Consultant",
      },
    ],
    education: [
      {
        date: "2015",
        degree: "Chartered Accountant (CA) Certification",
        institute: "ICAI",
      },
      {
        date: "2011 - 2014",
        degree: "Bachelor of Commerce (B.Com Hons)",
        institute: "SRCC Delhi",
      },
    ],
    myCourses: [
      {
        id: 401,
        title: "Corporate Tax Routing & Compliance Systems",
        category: "Finance",
        price: 175.0,
        img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=400",
        author: "Barclay Mcpherson",
      },
    ],
  },
  {
    id: 5,
    name: "Priya Patel",
    role: "Frontend Developer",
    coursesCount: 8,
    rating: "5.0 Ratings",
    email: "priya.patel@skillgro.in",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300",
    bio: "Passionate Frontend Architect dedicated to crafting semantic, highly accessible component design templates. Expert in Tailwind CSS compilation speeds, Next.js hydration flows, and animation triggers.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://priyacodes.dev",
    },
    experience: [
      {
        date: "2023 - Present",
        company: "Razorpay India",
        role: "UI Platform Engineer",
      },
      {
        date: "2020 - 2023",
        company: "Infosys Labs",
        role: "Frontend UI Developer",
      },
    ],
    education: [
      {
        date: "2016 - 2020",
        degree: "B.Tech in Information Technology",
        institute: "VIT Vellore",
      },
    ],
    myCourses: [
      {
        id: 501,
        title: "Tailwind CSS Performance Mastery Engine",
        category: "Development",
        price: 95.0,
        img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400",
        author: "Priya Patel",
      },
    ],
  },
  {
    id: 6,
    name: "Vikram Malhotra",
    role: "Data Scientist",
    coursesCount: 7,
    rating: "5.0 Ratings",
    email: "vikram.m@skillgro.in",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300",
    bio: "Analytical engine expert modeling prediction datasets, implementing predictive customer retention neural structures, and deploying automated Python analytics frameworks to production nodes.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://vikramdata.tech",
    },
    experience: [
      {
        date: "2022 - Present",
        company: "Ola Electric C-Suite Labs",
        role: "Lead Data Scientist",
      },
      {
        date: "2019 - 2022",
        company: "Mu Sigma Analytics",
        role: "Decision Scientist Consultant",
      },
    ],
    education: [
      {
        date: "2017 - 2019",
        degree: "M.Tech in Data Science",
        institute: "BITS Pilani",
      },
    ],
    myCourses: [
      {
        id: 601,
        title: "Python Machine Learning Prediction Tracks",
        category: "Analytics",
        price: 189.0,
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400",
        author: "Vikram Malhotra",
      },
    ],
  },
  {
    id: 7,
    name: "Nathaniel Cross",
    role: "Backend Developer",
    coursesCount: 6,
    rating: "5.0 Ratings",
    email: "nathaniel.c@skillgro.in",
    img: "https://images.unsplash.com/photo-1527983359383-4758693f760c?q=80&w=300",
    bio: "Focuses entirely on high-availability cloud database performance, scalable Redis caching clustering implementations, encryption key security protocols, and system reliability matrices.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://nathaniel.dev",
    },
    experience: [
      {
        date: "2023 - Present",
        company: "Zomato Core Infra Teams",
        role: "Database Engineer",
      },
      {
        date: "2021 - 2023",
        company: "Cognizant India",
        role: "Backend Developer",
      },
    ],
    education: [
      {
        date: "2017 - 2021",
        degree: "B.E. Computer Science",
        institute: "RVCE Bangalore",
      },
    ],
    myCourses: [
      {
        id: 701,
        title: "Node.js High-Throughput Cluster Processing",
        category: "Backend",
        price: 165.0,
        img: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=400",
        author: "Nathaniel Cross",
      },
    ],
  },
  {
    id: 8,
    name: "Deepak Rao",
    role: "Cloud Architect",
    coursesCount: 6,
    rating: "5.0 Ratings",
    email: "deepak.rao@skillgro.in",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300",
    bio: "Expert cloud engineering manager mapping enterprise localized physical setups straight into hyper-secure AWS/GCP dynamic infrastructure architectures with automated server redundancy nodes.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://deepakcloud.com",
    },
    experience: [
      {
        date: "2021 - Present",
        company: "Tech Mahindra Cloud Hub",
        role: "Solutions Consultant",
      },
      {
        date: "2018 - 2021",
        company: "TCS Systems Labs",
        role: "Network Administrator",
      },
    ],
    education: [
      {
        date: "2014 - 2018",
        degree: "B.Tech Electrical Engineering",
        institute: "IIT Delhi",
      },
    ],
    myCourses: [
      {
        id: 801,
        title: "AWS Cloud Infrastructure Multi-Region Scaling",
        category: "Cloud",
        price: 299.0,
        img: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=400",
        author: "Deepak Rao",
      },
    ],
  },
  {
    id: 9,
    name: "Siddharth Jain",
    role: "Mobile App Developer",
    coursesCount: 5,
    rating: "5.0 Ratings",
    email: "sid.jain@skillgro.in",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300",
    bio: "Dedicated app developer publishing hybrid React Native cross-compilation modules, real-time native camera frame capture filters hookups, and low-latency storage pipelines to store systems.",
    socials: {
      fb: "https://facebook.com",
      tw: "https://twitter.com",
      ln: "https://linkedin.com",
      gh: "https://github.com",
      website: "https://sidjain.apps",
    },
    experience: [
      {
        date: "2023 - Present",
        company: "Jio Platforms Limited",
        role: "Senior iOS/Android Engineer",
      },
      {
        date: "2021 - 2023",
        company: "Paytm Native Core Hub",
        role: "App Developer",
      },
    ],
    education: [
      {
        date: "2017 - 2021",
        degree: "B.Tech Information Technology",
        institute: "IIIT Hyderabad",
      },
    ],
    myCourses: [
      {
        id: 901,
        title: "React Native Mobile Component Framework Layouts",
        category: "Mobile Apps",
        price: 145.0,
        img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400",
        author: "Siddharth Jain",
      },
    ],
  },
];

export default function InstructorsPage() {
  // activeTutorId STATE CONTROL: (null = Pure 9 tutors dikhenge list mein, id aane par dynamic panel open hoga)
  const [activeTutorId, setActiveTutorId] = useState<number | null>(null);

  // Form States for Quick Contact Module Sidebar
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Real-time toast feedback confirmation tracker setup
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Instructor search look-up logic framework selector
  const selectedTutor = INDIAN_MENTORS_LIST.find((t) => t.id === activeTutorId);

  // ── CART SYNC LOGIC ENGINE (image_368de1.png Action Integration) ──
  const handleAddToCart = (course: any) => {
    if (typeof window !== "undefined") {
      // 1. Storage pipeline parse matrix key fetch array
      const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

      // Check duplicate parameters check logic
      const isAlreadyInCart = existingCart.some(
        (item: any) => item.id === course.id,
      );

      if (isAlreadyInCart) {
        setToastMessage(`"${course.title}" is already in your shopping cart!`);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2500);
        return;
      }

      // 2. Local storage parameters append logic sync
      const updatedCart = [...existingCart, course];
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      // 3. Dispatch broad event trigger system broadcast taaki navbar real-time sync kare bina browser manual refresh hue
      window.dispatchEvent(new Event("storage"));

      // Status feedback confirmation alert display setup
      setToastMessage(`Added "${course.title}" to cart! 🚀`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage(
      `Success: Message safely routed to ${selectedTutor?.name}!`,
    );
    setShowToast(true);
    setContactForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <>
      {/* ── REAL-TIME INTERACTIVE CONFIRMATION TOAST NOTIFICATION ── */}
      {showToast && (
        <div className="fixed bottom-10 right-10 z-[999999] animate-in fade-in slide-in-from-right-10 duration-300">
          <div className="bg-[#0D082C] text-white px-6 py-4 rounded-2xl shadow-2xl border-l-4 border-[#FFB649] flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-[#FFB649] animate-ping" />
            <p className="font-black text-sm m-0 tracking-wide">
              {toastMessage}
            </p>
          </div>
        </div>
      )}

      {/* ── BREADCRUMB SLAB LAYER HEADER (image_39cb7c.png Integration Style) ── */}
      <div className="relative w-full bg-gradient-to-br from-[#F5F6FF] via-[#F3F4FD] to-[#EBEBFF] py-20 pt-36 text-left border-b border-gray-100 overflow-hidden">
        <div className="absolute top-[-20%] right-[-5%] w-[400px] h-[400px] bg-gradient-to-tr from-[#5C51EF]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#5C51EF 1.5px, transparent 1.5px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="max-w-[1320px] mx-auto px-6 relative z-10 flex flex-col justify-center">
          <div className="flex items-center gap-3.5">
            <div className="w-1.5 h-9 bg-[#5C51EF] rounded-full shadow-[0_0_10px_rgba(92,81,239,0.4)]" />
            <h1 className="text-4xl md:text-5xl font-black text-[#0D082C] tracking-tight">
              {selectedTutor ? "Instructor Details" : "Instructors"}
            </h1>
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-4 flex items-center gap-2">
            <Link
              href="/"
              className="no-underline text-gray-400 hover:text-[#5C51EF]"
            >
              Home
            </Link>
            <span className="text-gray-300 font-normal select-none">&gt;</span>
            <span
              onClick={() => {
                setActiveTutorId(null);
              }}
              className="text-gray-400 hover:text-[#5C51EF] cursor-pointer"
            >
              Instructors
            </span>
            {selectedTutor && (
              <>
                <span className="text-gray-300 font-normal select-none">
                  &gt;
                </span>
                <span className="text-[#5C51EF] bg-[#5C51EF]/10 px-3 py-1 rounded-full text-[11px] font-black shadow-sm">
                  {selectedTutor.name}
                </span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* ── CENTRAL MAIN CONTROL FLOW MATRIX CONTAINER AREA ── */}
      <div className="max-w-[1320px] mx-auto px-6 py-20 bg-white">
        {!selectedTutor ? (
          /* ════════════════ VIEW A: ALL 9 INSTRUCTORS MASTER DASHBOARD LIST GRID (image_39c87d.jpg Style) ════════════════ */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 items-center">
            {INDIAN_MENTORS_LIST.map((instructor) => (
              <div
                key={instructor.id}
                className="flex items-center gap-6 text-left group transition-all duration-300"
              >
                {/* Image Trigger with route shift parameters wrap logic */}
                <div
                  onClick={() => {
                    setActiveTutorId(instructor.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-[140px] h-[140px] rounded-full overflow-hidden flex-shrink-0 border-none relative bg-gray-50 shadow-sm cursor-pointer"
                >
                  <img
                    src={instructor.img}
                    alt={instructor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Identity string details indicators mapping setup */}
                <div className="space-y-1.5 min-w-0">
                  <h3
                    onClick={() => {
                      setActiveTutorId(instructor.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-[19px] font-black text-[#0D082C] tracking-tight leading-snug m-0 group-hover:text-[#5C51EF] transition-colors duration-200 truncate cursor-pointer"
                  >
                    {instructor.name}
                  </h3>
                  <p className="text-[#5C51EF] font-bold text-xs uppercase tracking-wider m-0">
                    {instructor.role}
                  </p>

                  <div className="flex flex-col space-y-0.5 text-xs text-gray-400 font-bold pt-1">
                    <span>{instructor.coursesCount} Courses</span>
                    <span className="text-amber-500 flex items-center gap-1">
                      ★ {instructor.rating}
                    </span>
                  </div>

                  {/* Inline External Links handles wrapper row layout matrix */}
                  <div className="flex items-center gap-2 pt-2.5">
                    <a
                      href={instructor.socials.fb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-full border border-solid border-gray-200 text-gray-400 hover:text-white hover:bg-[#1877F2] flex items-center justify-center transition-all"
                    >
                      <svg
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="w-3 h-3"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    </a>
                    <a
                      href={instructor.socials.ln}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-full border border-solid border-gray-200 text-gray-400 hover:text-white hover:bg-[#0A66C2] flex items-center justify-center transition-all"
                    >
                      <svg
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="w-3 h-3"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" />
                      </svg>
                    </a>
                    <a
                      href={instructor.socials.gh}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-full border border-solid border-gray-200 text-gray-400 hover:text-white hover:bg-[#0D082C] flex items-center justify-center transition-all"
                    >
                      <svg
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="w-3.5 h-3.5"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.992 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"
                        />
                      </svg>
                    </a>
                    <a
                      href={instructor.socials.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 rounded-full border border-solid border-gray-200 text-[#5C51EF] hover:text-white hover:bg-[#5C51EF] flex items-center justify-center transition-all"
                    >
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        className="w-3.5 h-3.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ════════════════ VIEW B: EXPANDED SINGLE INSTRUCTOR SPECIFIC SYSTEM MODULE PANEL ════════════════ */
          <div className="space-y-12 animate-in fade-in duration-300">
            <div className="text-left">
              <button
                onClick={() => setActiveTutorId(null)}
                className="bg-gray-100 hover:bg-[#5C51EF] hover:text-white text-[#0D082C] font-black text-xs px-5 py-3 rounded-xl border-none transition-all cursor-pointer shadow-xs"
              >
                ← Back to All Instructors
              </button>
            </div>

            {/* ── B1: HERO CARD HEADER CONTAINER (image_38db82.png Style Layout) ── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
              {/* Dark Profile Component Banner Frame */}
              <div className="lg:col-span-8 bg-[#18163E] rounded-[32px] p-8 md:p-10 text-white flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
                <div className="w-[160px] h-[160px] rounded-full overflow-hidden border-4 border-white/10 shadow-2xl flex-shrink-0 bg-white">
                  <img
                    src={selectedTutor.img}
                    alt={selectedTutor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-4 text-center md:text-left min-w-0 flex-grow">
                  <div className="space-y-1">
                    <h2 className="text-3xl font-black tracking-tight m-0">
                      {selectedTutor.name}
                    </h2>
                    <p className="text-gray-400 font-bold text-sm tracking-wider uppercase">
                      {selectedTutor.role}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-gray-300">
                    <span className="flex items-center gap-1 text-amber-400">
                      ★ (5.0 Reviews)
                    </span>
                    <span className="text-white/20">|</span>
                    <span className="break-all">{selectedTutor.email}</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium line-clamp-3 m-0">
                    {selectedTutor.bio}
                  </p>

                  {/* Separate explicit round badge social matrices layout maps */}
                  <div className="flex items-center gap-2.5 pt-2 justify-center md:justify-start">
                    {Object.entries(selectedTutor.socials).map(
                      ([key, link]) => (
                        <a
                          key={key}
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#0D082C] flex items-center justify-center text-xs font-black capitalize transition-all"
                        >
                          {key.slice(0, 2)}
                        </a>
                      ),
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Contact Form Element Box (Right Sidebar Widget Component Node) */}
              <div className="lg:col-span-4 bg-white border border-gray-100 rounded-[32px] p-6 text-left shadow-[0_15px_40px_rgba(0,0,0,0.02)]">
                <h4 className="text-lg font-black text-[#0D082C] tracking-tight m-0">
                  Quick Contact
                </h4>
                <p className="text-gray-400 text-xs font-bold mt-1 mb-5">
                  Feel free to contact me through mail!
                </p>
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Name"
                    required
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200/60 rounded-xl px-4 py-3 font-bold text-xs text-[#0D082C] outline-none"
                  />
                  <input
                    type="email"
                    placeholder="E-mail"
                    required
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200/60 rounded-xl px-4 py-3 font-bold text-xs text-[#0D082C] outline-none"
                  />
                  <input
                    type="text"
                    placeholder="subject"
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        subject: e.target.value,
                      })
                    }
                    className="w-full bg-gray-50 border border-gray-200/60 rounded-xl px-4 py-3 font-bold text-xs text-[#0D082C] outline-none"
                  />
                  <textarea
                    placeholder="Type Message"
                    rows={3}
                    required
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        message: e.target.value,
                      })
                    }
                    className="w-full bg-gray-50 border border-gray-200/60 rounded-xl p-4 font-bold text-xs text-[#0D082C] outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#5C51EF] hover:bg-[#4338CA] text-white font-black text-xs py-3.5 rounded-xl border-none shadow-md cursor-pointer transition-colors"
                  >
                    Send Message →
                  </button>
                </form>
              </div>
            </div>

            {/* ── B2: BIOGRAPHY LAYOUT CONTAINER BLOCK AREA (image_38db82.png Bottom Panel Layout) ── */}
            <div className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 text-left shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
              <h3 className="text-xl font-black text-[#0D082C] tracking-tight mb-4">
                Biography
              </h3>
              <p className="text-gray-500 font-medium text-sm md:text-base leading-relaxed m-0 whitespace-pre-line">
                {selectedTutor.bio}
              </p>
            </div>

            {/* ── B3: EXPERIENCE & EDUCATION HISTORICAL TIMELINES GRID (image_38db5c.png Layout) ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {/* Experience Timeline Element Box */}
              <div className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
                <h3 className="text-xl font-black text-[#0D082C] tracking-tight mb-8">
                  Experience
                </h3>
                <div className="relative border-l-2 border-solid border-gray-100 pl-6 space-y-8 ml-2">
                  {selectedTutor.experience.map((exp, idx) => (
                    <div key={idx} className="relative">
                      {/* Interactive Visual Node Point Timeline Dot indicator */}
                      <div className="absolute -left-[33px] top-1 w-3.5 h-3.5 rounded-full bg-[#5C51EF] border-4 border-solid border-white shadow-sm" />
                      <span className="text-[11px] text-gray-400 font-bold">
                        {exp.date}
                      </span>
                      <h4 className="text-base font-black text-[#0D082C] mt-1 m-0">
                        {exp.company}
                      </h4>
                      <p className="text-gray-400 text-xs font-bold mt-0.5">
                        {exp.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Timeline Element Box */}
              <div className="bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.01)]">
                <h3 className="text-xl font-black text-[#0D082C] tracking-tight mb-8">
                  Education
                </h3>
                <div className="relative border-l-2 border-solid border-gray-100 pl-6 space-y-8 ml-2">
                  {selectedTutor.education.map((edu, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[33px] top-1 w-3.5 h-3.5 rounded-full bg-[#5C51EF] border-4 border-solid border-white shadow-sm" />
                      <span className="text-[11px] text-gray-400 font-bold">
                        {edu.date}
                      </span>
                      <h4 className="text-base font-black text-[#0D082C] mt-1 m-0">
                        {edu.degree}
                      </h4>
                      <p className="text-gray-400 text-xs font-bold mt-0.5">
                        {edu.institute}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── B4: MY COURSES SYSTEM GRID LIST (Fixed image_38db25.png + image_368de1.png Add to Cart Integration) ── */}
            <div className="space-y-6 text-left">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-[#0D082C] tracking-tight m-0">
                    My Courses
                  </h3>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">
                    Checkout my latest courses
                  </p>
                </div>
                {/* Arrow sliders decoration layout navigation anchors */}
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-400 font-bold flex items-center justify-center cursor-not-allowed text-xs">
                    &lt;
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#5C51EF] text-white font-bold flex items-center justify-center text-xs shadow-md cursor-pointer hover:bg-[#4338CA]">
                    &gt;
                  </div>
                </div>
              </div>

              {/* Dynamic Course Processing Grid cards layer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedTutor.myCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white border border-gray-100 rounded-[24px] p-4 shadow-[0_4px_25px_rgba(0,0,0,0.01)] flex flex-col justify-between hover:shadow-[0_15px_35px_rgba(92,81,239,0.05)] transition-all duration-300"
                  >
                    <div>
                      {/* Image Thumbnail layout parameters frame container */}
                      <div className="relative overflow-hidden rounded-[16px] h-[165px] mb-4 bg-gray-50">
                        <img
                          src={course.img}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-3 left-3 bg-white/90 text-[#5C51EF] text-[10px] font-black uppercase px-2.5 py-1 rounded-md">
                          {course.category}
                        </span>
                        <span className="absolute top-3 right-3 bg-white/90 text-red-400 font-bold text-xs p-1.5 rounded-full shadow-xs cursor-pointer flex items-center justify-center">
                          ♥
                        </span>
                      </div>
                      <h4 className="text-base font-black text-[#0D082C] leading-snug line-clamp-2 h-[44px]">
                        {course.title}
                      </h4>
                      <p className="text-gray-400 text-xs font-semibold mt-1 mb-4">
                        By {selectedTutor.name}
                      </p>
                    </div>

                    {/* Operational Action Footer row block elements (Fixed local storage emitter system hook) */}
                    <div className="pt-3 border-t border-dashed border-gray-100 flex items-center justify-between">
                      <button
                        onClick={() =>
                          handleAddToCart({
                            id: course.id,
                            title: course.title,
                            category: course.category,
                            price: course.price,
                            img: course.img,
                            author: selectedTutor.name,
                          })
                        }
                        className="bg-[#FFB649] hover:bg-yellow-500 text-[#0D082C] font-black text-[11px] px-4 py-2.5 rounded-xl border-none transition-all active:translate-y-[1px] cursor-pointer shadow-[0_3px_0px_rgba(0,0,0,0.08)]"
                      >
                        Add To Cart →
                      </button>
                      <span className="text-lg font-black text-[#5C51EF]">
                        ${course.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
