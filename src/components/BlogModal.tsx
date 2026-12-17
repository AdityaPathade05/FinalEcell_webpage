import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Clock, 
  Calendar, 
  User, 
  Tag, 
  Share2, 
  Check, 
  Linkedin, 
  Twitter, 
  ArrowLeft,
  BookOpen,
  FileText,
  Download,
  ExternalLink
} from 'lucide-react';
import { BlogPost } from '../types';
import { PdfViewer } from './PdfViewer';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onSelectPost?: (post: BlogPost) => void;
  allPosts?: BlogPost[];
}

export const BlogModal: React.FC<BlogModalProps> = ({ 
  post, 
  onClose,
  allPosts = []
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'pdf' | 'article'>('pdf');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (post) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      if (post.pdfUrl) {
        setActiveTab('pdf');
      } else {
        setActiveTab('article');
      }
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [post, onClose]);

  if (!mounted || !post) return null;

  const handleCopyLink = () => {
    const url = window.location.href.split('#')[0] + `#blog-${post.slug}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`Read "${post.title}" on E-Cell TAE:`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const handleShareLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const modalContent = (
    <AnimatePresence>
      <motion.div 
        id="fullscreen-blog-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[99999] flex flex-col bg-[#07070a] text-slate-100 overflow-hidden w-screen h-screen select-none"
      >
        {/* Fullscreen Navigation Top Bar */}
        <header className="h-16 px-3 sm:px-6 flex items-center justify-between bg-[#0b0b10] border-b border-white/10 shadow-2xl z-30 flex-shrink-0">
          {/* Left: Prominent Back to Website Button & Branding */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 hover:brightness-110 text-black font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/25 active:scale-95 transition-all cursor-pointer"
              title="Return to Website (Esc)"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
              <span className="font-extrabold">Back to Website</span>
            </button>

            <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-white/10 text-xs">
              <span className="font-bold text-amber-400">E-CELL TAE</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 font-medium truncate max-w-xs xl:max-w-md">
                {post.title}
              </span>
            </div>
          </div>

          {/* Center: View Switcher (PDF Document vs Article View) */}
          {post.pdfUrl && (
            <div className="flex items-center p-1 rounded-xl bg-black/60 border border-white/10 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('pdf')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'pdf'
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Visual Document</span>
                <span className="sm:hidden">Document</span>
              </button>

              <button
                onClick={() => setActiveTab('article')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === 'article'
                    ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Article View</span>
                <span className="sm:hidden">Article</span>
              </button>
            </div>
          )}

          {/* Right Action Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {post.pdfUrl && (
              <>
                <a
                  href={post.pdfUrl}
                  download="ECELL_BLOG_1.pdf"
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
                  title="Download Official PDF"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Download</span>
                </a>

                <a
                  href={post.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                  title="Open Original PDF in New Tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </>
            )}

            <button
              onClick={handleCopyLink}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
              title="Copy Article Link"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              aria-label="Close Fullscreen"
              className="p-2 rounded-xl bg-white/10 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-white/10 transition-colors cursor-pointer"
              title="Close Fullscreen (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Fullscreen Content Area */}
        <div className="flex-1 w-full h-[calc(100vh-64px)] relative bg-[#060609] overflow-hidden">
          {activeTab === 'pdf' && post.pdfUrl ? (
            /* Custom Canvas-rendered PDF Viewer without any browser toolbars */
            <PdfViewer pdfUrl={post.pdfUrl} title={post.title} />
          ) : (
            /* Formatted Article Mode */
            <div className="w-full h-full overflow-y-auto px-4 py-8 sm:px-6 lg:px-8 select-text">
              <div className="max-w-4xl mx-auto space-y-6 pb-20">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-3 py-1 rounded-full font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider text-[11px]">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.publishedAt}</span>
                  </div>
                  <span className="text-white/20">•</span>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
                  {post.title}
                </h1>

                {/* Author Card */}
                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  {post.author.avatarUrl ? (
                    <img 
                      src={post.author.avatarUrl} 
                      alt={post.author.name}
                      className="w-12 h-12 rounded-full object-cover border border-amber-500/30"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <User className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-white text-base">{post.author.name}</p>
                    <p className="text-xs text-slate-400">{post.author.role} • Trinity Academy of Engineering</p>
                  </div>
                </div>

                {/* Cover Image */}
                <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <img 
                    src={post.coverImage} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Article Body */}
                <div className="space-y-5 text-slate-200 text-base sm:text-lg leading-relaxed pt-2">
                  {post.content.map((paragraph, index) => {
                    if (paragraph.startsWith('## ')) {
                      return (
                        <h2 key={index} className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-300 pt-8 pb-2 border-b border-white/10">
                          {paragraph.replace('## ', '')}
                        </h2>
                      );
                    }
                    if (paragraph.startsWith('> ')) {
                      return (
                        <blockquote key={index} className="my-8 p-6 rounded-2xl bg-gradient-to-r from-amber-500/15 to-orange-500/10 border-l-4 border-amber-400 italic text-amber-200 text-lg sm:text-xl font-medium shadow-xl">
                          {paragraph.replace('> ', '')}
                        </blockquote>
                      );
                    }
                    if (paragraph.startsWith('Step ')) {
                      const parts = paragraph.split(': ');
                      const stepTitle = parts[0];
                      const stepDesc = parts.slice(1).join(': ');
                      return (
                        <div key={index} className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col sm:flex-row sm:items-start gap-3">
                          <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30 whitespace-nowrap self-start">
                            {stepTitle}
                          </span>
                          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                            {stepDesc || ''}
                          </p>
                        </div>
                      );
                    }
                    if (paragraph.startsWith('Connect with us:')) {
                      return (
                        <div key={index} className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 whitespace-pre-line text-sm sm:text-base text-amber-200">
                          {paragraph}
                        </div>
                      );
                    }
                    return (
                      <p key={index} className="leading-relaxed">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Topics & Tags */}
                <div className="pt-6 border-t border-white/10">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Topics & Themes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-white/5 border border-white/10 text-slate-300"
                      >
                        <Tag className="w-3 h-3 text-amber-400/80" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Share Footer Banner */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                  <div>
                    <p className="text-sm font-bold text-amber-300">Enjoyed reading this blog?</p>
                    <p className="text-xs text-slate-400">Share it with fellow student entrepreneurs and engineers.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleShareLinkedIn}
                      className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-500/30 transition-colors cursor-pointer"
                      title="Share on LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleShareTwitter}
                      className="p-2.5 rounded-xl bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 border border-sky-500/30 transition-colors cursor-pointer"
                      title="Share on Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="p-2.5 rounded-xl bg-white/10 text-slate-300 hover:bg-white/20 border border-white/10 transition-colors cursor-pointer"
                      title="Copy URL"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Floating Quick "Back to Website" Pill for convenient scrolling */}
        <button
          onClick={onClose}
          className="fixed bottom-6 left-6 z-[100000] inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#0e0e14]/90 hover:bg-black text-amber-400 hover:text-amber-300 border border-amber-500/40 shadow-2xl backdrop-blur-md font-bold text-xs sm:text-sm cursor-pointer hover:scale-105 active:scale-95 transition-all"
          title="Return to Website"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          <span>Back to Website</span>
        </button>
      </motion.div>
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};
