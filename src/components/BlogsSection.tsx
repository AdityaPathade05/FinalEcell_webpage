import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  PlusCircle, 
  Tag, 
  User, 
  Feather,
  FileText,
  Maximize2
} from 'lucide-react';
import { blogsData } from '../data/blogsData';
import { BlogPost, BlogCategory } from '../types';
import { BlogModal } from './BlogModal';

const CATEGORIES: BlogCategory[] = [
  'All',
  'Startup Insights',
  'IIT Bombay NEC',
  'Workshops & Events',
  'Student Founders',
  'Innovation & Tech',
];

export const BlogsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [showDraftGuide, setShowDraftGuide] = useState(false);

  // Filter posts based on selected category and search term
  const filteredPosts = blogsData.filter((post) => {
    const matchesCategory = 
      selectedCategory === 'All' || post.category === selectedCategory;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.tags.some((t) => t.toLowerCase().includes(query)) ||
      post.author.name.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogsData.find((p) => p.featured) || blogsData[0];
  const isShowingFeatured = selectedCategory === 'All' && !searchQuery && !!featuredPost;
  const remainingPosts = isShowingFeatured
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  const handleOpenBlog = (post: BlogPost) => {
    setActivePost(post);
  };

  return (
    <section id="blogs" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Ambience Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Knowledge Hub & Articles</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          E-Cell <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent">Chronicles</span> & Insights
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
          From startup validation frameworks and IIT Bombay NEC updates to founder blueprints, 
          dive into high-impact ideas written by our campus leaders, innovators, and mentors.
        </p>

        {/* Quick Post Contribution Pill */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            onClick={() => setShowDraftGuide(true)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 hover:text-amber-300 border border-white/10 transition-colors cursor-pointer"
          >
            <Feather className="w-3.5 h-3.5 text-amber-400" />
            <span>How to post your blog here</span>
          </button>
        </div>
      </div>

      {/* Category Pills & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/25 font-bold'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles, topics..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
          />
        </div>
      </div>

      {/* Featured Blog Banner (shows when no specific search is active and category is All) */}
      {selectedCategory === 'All' && !searchQuery && featuredPost && (
        <div 
          onClick={() => handleOpenBlog(featuredPost)}
          className="group relative rounded-3xl overflow-hidden border border-white/10 hover:border-amber-500/40 bg-gradient-to-b from-white/[0.05] to-transparent p-5 sm:p-8 mb-12 cursor-pointer transition-all duration-300 shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Image Column */}
            <div className="lg:col-span-7 relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/10">
              <img 
                src={featuredPost.coverImage} 
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-black shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Story</span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="font-bold text-amber-400 uppercase tracking-wider">
                  {featuredPost.category}
                </span>
                <span>•</span>
                <span>{featuredPost.readTime}</span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-white group-hover:text-amber-300 transition-colors leading-tight">
                {featuredPost.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                {featuredPost.excerpt}
              </p>

              {/* Author & CTA */}
              <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {featuredPost.author.avatarUrl ? (
                    <img 
                      src={featuredPost.author.avatarUrl} 
                      alt={featuredPost.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-amber-500/30"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-bold text-white">{featuredPost.author.name}</p>
                    <p className="text-[11px] text-slate-400">{featuredPost.author.role}</p>
                  </div>
                </div>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenBlog(featuredPost);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 text-black hover:brightness-110 shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Read Fullscreen (PDF) ↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Blog Cards */}
      {remainingPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {remainingPosts.map((post) => (
            <motion.article
              key={post.id}
              onClick={() => setActivePost(post)}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col rounded-2xl overflow-hidden bg-[#0c0c12] border border-white/10 hover:border-amber-500/40 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-amber-500/10"
            >
              {/* Thumbnail */}
              <div className="relative h-48 w-full overflow-hidden border-b border-white/5">
                <img 
                  src={post.coverImage} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-black/70 backdrop-blur-md text-amber-300 border border-amber-400/30">
                  {post.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-grow p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <Calendar className="w-3 h-3" />
                  <span>{post.publishedAt}</span>
                  <span>•</span>
                  <Clock className="w-3 h-3" />
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-heading text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed flex-grow">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span 
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-medium bg-white/5 text-slate-400 border border-white/5"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Card Footer */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    {post.author.avatarUrl ? (
                      <img 
                        src={post.author.avatarUrl} 
                        alt={post.author.name}
                        className="w-6 h-6 rounded-full object-cover border border-amber-500/20"
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">
                        <User className="w-3 h-3" />
                      </div>
                    )}
                    <span className="font-semibold text-slate-300 truncate max-w-[120px]">
                      {post.author.name}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-bold text-amber-400 group-hover:translate-x-1 transition-transform text-xs">
                    <span>Read Fullscreen</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Empty State when search or category filter has no results */}
      {filteredPosts.length === 0 && (
        <div className="py-16 text-center rounded-2xl bg-white/[0.02] border border-white/5">
          <BookOpen className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h4 className="font-heading text-lg font-bold text-white">No articles found</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Try adjusting your search query or selecting a different category filter.
          </p>
        </div>
      )}

      {/* Reader Modal */}
      <BlogModal
        post={activePost}
        onClose={() => setActivePost(null)}
        onSelectPost={(post) => setActivePost(post)}
        allPosts={blogsData}
      />

      {/* Draft & Post Guide Modal */}
      {showDraftGuide && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setShowDraftGuide(false)}
        >
          <div 
            className="relative w-full max-w-lg p-6 rounded-2xl bg-[#0f0f15] border border-amber-500/30 text-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <Feather className="w-5 h-5 text-amber-400" />
                <h3 className="font-heading font-bold text-lg text-white">How to Post Blogs</h3>
              </div>
              <button 
                onClick={() => setShowDraftGuide(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>
                Posting an article on the E-Cell TAE website is simple and built directly into the codebase:
              </p>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs">
                <p className="font-mono text-amber-300">1. Open: src/data/blogsData.ts</p>
                <p>2. Add a new blog object with your title, author name, category, cover image, and content paragraphs.</p>
                <p className="font-mono text-amber-300">3. Run: npm run build && npm run deploy</p>
              </div>
              <p className="text-slate-400 text-xs">
                Your new article will automatically appear in this section with real-time search, category filtering, reading time calculations, and social sharing links!
              </p>
            </div>

            <div className="mt-5 text-right">
              <button
                onClick={() => setShowDraftGuide(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-black hover:bg-amber-400 cursor-pointer"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
