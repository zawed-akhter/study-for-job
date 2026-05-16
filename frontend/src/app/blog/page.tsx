"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

// ── GLOBAL BLOG DATA STREAM ──
const ALL_BLOGS_DATA = [
  { id: 1, title: "Top Classroom Resources for Teachers", category: "Evaluation", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800" },
  { id: 2, title: "Latest Research in Educational Technology", category: "Education", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800" },
  { id: 3, title: "Promoting Health and Wellbeing in Schools", category: "Strategies", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800" },
  { id: 4, title: "Effective Evaluation Techniques for Teachers", category: "Involvement", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800" },
  { id: 5, title: "Parental Involvement: Building Strong Home", category: "Evaluation", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1513258496099-48168024addd?q=80&w=800" },
  { id: 6, title: "Understanding Educational Psychology", category: "Technology", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=800" },
  { id: 7, title: "Curriculum Development: Crafting Core Methods", category: "Development", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800" },
  { id: 8, title: "Innovative Strategies for Engaging Students", category: "Strategies", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800" },
  { id: 9, title: "Technology in the Classroom we provide", category: "Health", date: "04 Jun, 2024", author: "Admin", img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800" }
];

const categoriesList = ["Development", "Education", "Evaluation", "Health", "Involvement", "Psychology", "Strategies", "Technology"];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredBlogs, setFilteredBlogs] = useState(ALL_BLOGS_DATA);
  
  // ── SCREEN TOGGLE STATE BLOCK (null = grid dikhega, id pass karne par detail panel khulega) ──
  const [activeBlogId, setActiveBlogId] = useState<number | null>(null);

  useEffect(() => {
    let result = ALL_BLOGS_DATA;
    if (selectedCategory !== "All") {
      result = result.filter(b => b.category.toLowerCase() === selectedCategory.toLowerCase());
    }
    if (searchQuery.trim() !== "") {
      result = result.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    setFilteredBlogs(result);
  }, [searchQuery, selectedCategory]);

  // Dynamic targeting pointer for active details layer
  const currentPost = ALL_BLOGS_DATA.find(b => b.id === activeBlogId);

  return (
    <>
      {/* ── HEADER BREADCRUMB SLAB ── */}
      <div className="relative w-full bg-gradient-to-br from-[#F5F6FF] via-[#F3F4FD] to-[#EBEBFF] py-24 pt-36 text-left border-b border-gray-100 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 relative z-10 flex flex-col justify-center">
          <div className="flex items-center gap-3.5">
            <div className="w-1.5 h-10 bg-[#5C51EF] rounded-full shadow-[0_0_12px_rgba(92,81,239,0.3)]" />
            <h1 className="text-4xl md:text-5xl font-black text-[#0D082C] tracking-tight">
              {currentPost ? "Blog Details" : "Blog Feed"}
            </h1>
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-4 flex items-center gap-2">
            <Link href="/" className="no-underline text-gray-400 hover:text-[#5C51EF]">Home</Link>
            <span className="text-gray-300 font-normal select-none">&gt;</span>
            <span 
              onClick={() => setActiveBlogId(null)} 
              className="text-gray-400 hover:text-[#5C51EF] cursor-pointer"
            >
              Blog
            </span>
            {currentPost && (
              <>
                <span className="text-gray-300 font-normal select-none">&gt;</span>
                <span className="text-[#5C51EF] bg-[#5C51EF]/10 px-3 py-1 rounded-full text-[11px] font-black shadow-sm">Details</span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* ── CENTRAL WORKSPACE LAYOUT ── */}
      <div className="max-w-[1320px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* ── LEFT CONFIGURABLE DATA CONTENT FLOW PANEL (8 COLS) ── */}
          <div className="lg:col-span-8">
            
            {!currentPost ? (
              /* ── VIEW A: GRID RENDER DISPLAY CONTAINER (image_52c525.jpg Left State) ── */
              filteredBlogs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                  {filteredBlogs.map((blog) => (
                    <div 
                      key={blog.id} 
                      onClick={() => { setActiveBlogId(blog.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="bg-white border border-gray-100/90 rounded-[24px] p-4 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_45px_rgba(92,81,239,0.06)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="relative overflow-hidden rounded-[18px] h-[170px] mb-5 bg-gray-50">
                          <img src={blog.img} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <span className="absolute top-3 left-3 bg-[#5C51EF] text-white text-[10px] font-black uppercase px-2.5 py-1.5 rounded-lg">
                            {blog.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-gray-400 text-[11px] font-black mb-3 uppercase tracking-wider">
                          <span className="flex items-center gap-1.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5 text-[#5C51EF]"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>{blog.date}</span>
                          <span className="flex items-center gap-1.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5 text-[#5C51EF]"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>by {blog.author}</span>
                        </div>
                        <h4 className="text-[16px] font-black text-[#0D082C] leading-snug line-clamp-2 h-[44px] group-hover:text-[#5C51EF] transition-colors duration-200">
                          {blog.title}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-gray-50 rounded-[24px] font-bold text-gray-400">No matching articles found.</div>
              )
            ) : (
              /* ── VIEW B: EXPANDED SINGLE CARD TARGET VIEW BLOCK (image_52b1a4.jpg Left State) ── */
              <div className="text-left space-y-8 animate-in fade-in duration-300">
                <button 
                  onClick={() => setActiveBlogId(null)}
                  className="bg-gray-100 hover:bg-[#5C51EF] hover:text-white text-[#0D082C] font-black text-xs px-5 py-2.5 rounded-xl border-none transition-all cursor-pointer mb-4"
                >
                  ← Back to Blogs List
                </button>
                <div className="w-full h-[420px] overflow-hidden rounded-[32px] bg-gray-50 shadow-sm">
                  <img src={currentPost.img} alt={currentPost.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-wrap items-center gap-6 text-gray-400 text-xs font-bold uppercase tracking-wider border-b border-gray-100 pb-5">
                  <span className="flex items-center gap-1.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-[#5C51EF]"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>{currentPost.date}</span>
                  <span className="flex items-center gap-1.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-[#5C51EF]"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>by {currentPost.author}</span>
                  <span className="flex items-center gap-1.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 text-[#5C51EF]"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>2 Min Read</span>
                </div>
                <h2 className="text-2xl md:text-4xl font-black text-[#0D082C] tracking-tight">{currentPost.title}</h2>
                <div className="text-gray-500 font-medium text-sm md:text-base leading-relaxed space-y-6">
                  <p>In today's fast-paced, technology-driven world, engaging students in the classroom can be more challenging than ever. Traditional teaching methods are often insufficient to capture the attention and interest of modern learners. To address this, educators must adopt innovative strategies that not only engage students but also enhance their learning experiences. Here are some effective techniques to consider:</p>
                  <h4 className="text-lg font-black text-[#0D082C] pt-2">1. Gamification of Learning</h4>
                  <p>Gamification involves integrating game design elements into educational activities. This strategy can make learning more interactive and enjoyable. Examples include using point systems, leaderboards, and badges to motivate students.</p>
                  <h4 className="text-lg font-black text-[#0D082C] pt-2">2. Project-Based Learning (PBL)</h4>
                  <p>Project-Based Learning encourages students to learn by actively engaging in real-world and personally meaningful projects. This method promotes critical thinking, problem-solving, and collaboration.</p>
                </div>
                {/* Footer Labels tags element alignment setup */}
                <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-black text-[#0D082C] mr-1">Tags :</span>
                    {["tech", "health", "skill", "work"].map(t => <span key={t} className="bg-gray-100 text-gray-500 font-bold text-xs px-3 py-1.5 rounded-lg uppercase">{t}</span>)}
                  </div>
                </div>
                {/* Author Card row elements mapping */}
                <div className="bg-[#F8F9FF] rounded-[28px] p-6 flex flex-col sm:flex-row gap-6 border border-gray-100 mt-8">
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150" className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover" alt="avatar" />
                  <div className="space-y-1">
                    <h4 className="text-lg font-black text-[#0D082C] m-0">Admin</h4>
                    <p className="text-gray-500 text-sm leading-relaxed m-0">I am a web developer with a vast array of knowledge in many different front-end and back-end languages, responsive frameworks, databases, and best code practices.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT PANEL SIDEBAR ACTIONS (4 COLS - Right Sidebar Style) ── */}
          <div className="lg:col-span-4 space-y-8 sticky top-28">
            {/* Search */}
            <div className="bg-[#F8F9FF] border border-gray-100/80 rounded-[24px] p-6 relative flex items-center">
              <input 
                type="text" placeholder="Search here..." value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setActiveBlogId(null); }}
                className="w-full bg-white border border-gray-200/80 rounded-xl pl-4 pr-11 py-3.5 font-bold text-sm text-[#0D082C] outline-none"
              />
              <div className="absolute right-10 text-gray-400"><svg fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg></div>
            </div>

            {/* Categories links hooks */}
            <div className="bg-[#F8F9FF] border border-gray-100/80 rounded-[24px] p-6">
              <h3 className="text-[#0D082C] font-black text-lg mb-5 border-b pb-2 border-gray-200/60">Categories</h3>
              <div className="space-y-1">
                <button 
                  onClick={() => { setSelectedCategory("All"); setActiveBlogId(null); }}
                  className={`w-full text-left font-bold text-sm py-2 px-3 rounded-lg border-none cursor-pointer transition-all ${selectedCategory === "All" ? "bg-[#5C51EF] text-white" : "bg-transparent text-gray-500 hover:bg-gray-100"}`}
                >
                  › All Categories
                </button>
                {categoriesList.map((cat) => (
                  <button 
                    key={cat} onClick={() => { setSelectedCategory(cat); setActiveBlogId(null); }}
                    className={`w-full text-left font-bold text-sm py-2 px-3 rounded-lg border-none cursor-pointer transition-all ${selectedCategory.toLowerCase() === cat.toLowerCase() ? "bg-[#5C51EF] text-white" : "bg-transparent text-gray-500 hover:bg-gray-100"}`}
                  >
                    › {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Latest Posts Widget list elements */}
            <div className="bg-[#F8F9FF] border border-gray-100/80 rounded-[24px] p-6">
              <h3 className="text-[#0D082C] font-black text-lg mb-5 border-b pb-2 border-gray-200/60">Latest Post</h3>
              <div className="space-y-4">
                {ALL_BLOGS_DATA.slice(0, 5).map((post) => (
                  <div 
                    key={post.id} onClick={() => { setActiveBlogId(post.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="flex items-center gap-4 group cursor-pointer border-b border-gray-200/30 pb-3 last:border-none last:pb-0"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                      <img src={post.img} alt="post thumb" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col min-w-0 text-left">
                      <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1 mb-1 uppercase tracking-wide">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3 text-[#5C51EF]"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        {post.date}
                      </span>
                      <h5 className="text-xs font-black text-[#0D082C] group-hover:text-[#5C51EF] transition-colors leading-snug line-clamp-1 m-0">
                        {post.title}
                      </h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}