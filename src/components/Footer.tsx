import React from 'react';
import { 
  Rocket, 
  ArrowUp, 
  Instagram, 
  Linkedin, 
  Youtube,
  Mail, 
  ShieldCheck, 
  ExternalLink,
  Award
} from 'lucide-react';
import { ECellLogo } from './ECellLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#030306] text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top Banner Quote from Page 11 of PDF */}
        <div className="mb-14 p-8 rounded-3xl glass-panel border border-amber-500/20 text-center relative overflow-hidden bg-gradient-to-b from-amber-500/10 to-transparent">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 mb-3">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>PROGRESS REPORT • TRINITY ACADEMY OF ENGINEERING</span>
          </div>

          <h3 className="font-heading text-2xl sm:text-4xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
            "Growing an Entrepreneurial Culture, One Milestone at a Time"
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            The Entrepreneurship Cell • Trinity Academy of Engineering, Pune • KJ's Educational Institute
          </p>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Institution */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-md shadow-amber-500/20">
                <ECellLogo size={38} showText={false} className="w-full h-full rounded-full" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-base text-white">
                  E-CELL TAE
                </span>
                <span className="text-[10px] text-amber-400 ml-2 font-mono">PUNE</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Fostering innovation, student-led tech startups, and entrepreneurial leadership across all engineering disciplines at Trinity Academy of Engineering in association with IIT Bombay E-Cell.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/ecell_tae"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white/5 hover:bg-pink-600/20 hover:text-pink-400 border border-white/10 transition-colors"
                title="@ecell_tae Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/e-cell-tae-bb84b942a"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white/5 hover:bg-blue-600/20 hover:text-blue-400 border border-white/10 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCp-Mewz2M0Hor98y9D5cU_A"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl bg-white/5 hover:bg-red-600/20 hover:text-red-400 border border-white/10 transition-colors"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="mailto:ecell.tae@tae.edu.in"
                className="p-2 rounded-xl bg-white/5 hover:bg-amber-500/20 hover:text-amber-300 border border-white/10 transition-colors"
                title="Email Secretariat"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="font-tech text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">
                  About E-Cell TAE
                </a>
              </li>
              <li>
                <a href="#milestones" className="hover:text-amber-400 transition-colors">
                  9-Milestone Progress Report
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-amber-400 transition-colors">
                  Anti-Gravity Draggable Team
                </a>
              </li>
              <li>
                <a href="#media-hub" className="hover:text-pink-400 transition-colors flex items-center gap-1">
                  <span>Reels & Instagram (@ecell_tae)</span>
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-400 transition-colors">
                  Documentary Gallery & Media
                </a>
              </li>
              <li>
                <a href="#speakers" className="hover:text-amber-400 transition-colors">
                  Inspirational Mentors
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-400 transition-colors">
                  Contact Secretariat
                </a>
              </li>
            </ul>
          </div>

          {/* Institutional & Challenge Track */}
          <div className="space-y-3">
            <h4 className="font-tech text-xs font-bold uppercase tracking-wider text-white">
              Affiliations
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>KJ's Educational Institute, Pune</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Affiliated to SPPU & AICTE</span>
              </li>
              <li className="flex items-center gap-1.5 text-amber-300">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>IIT Bombay E-Cell NEC Track</span>
              </li>
              <li className="pt-2">
                <span className="text-[11px] text-slate-400 block">Campus:</span>
                <span className="text-[11px] text-slate-300">Kondhwa-Saswad Road, Pune 411048</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Credits & Acknowledgement ─────────────────────────────── */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="cred-container">

            {/* ── Row 1: Rocket icon + all text content ── */}
            <div className="cred-top-row">

              {/* Rocket icon */}
              <div className="cred-icon-box">🚀</div>

              {/* Text block */}
              <div className="cred-text-block">

                {/* Badge */}
                <span className="cred-badge">Special Acknowledgement &amp; Credits</span>

                {/* Heading */}
                <p className="cred-heading">Engineered &amp; Developed By</p>

                {/* Description */}
                <p className="cred-desc">
                  Heartfelt recognition and gratitude to the core technical innovators who built and
                  designed the digital experience for <strong>E-Cell TAE</strong>.
                </p>

                {/* ── Technical Guide Section ── */}
                <div className="cred-section-group">
                  <span className="cred-sublabel">TECHNICAL GUIDE</span>
                  
                  <div className="cred-guide-wrapper">
                    <div
                      className="cred-card cred-card-guide"
                      onMouseMove={e => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
                        const my = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
                        e.currentTarget.style.setProperty('--mx', `${mx.toFixed(1)}px`);
                        e.currentTarget.style.setProperty('--my', `${my.toFixed(1)}px`);
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.setProperty('--mx', '0px');
                        e.currentTarget.style.setProperty('--my', '0px');
                      }}
                    >
                      {/* Avatar */}
                      <div className="cred-avatar cred-avatar-guide">
                        <img
                          src="/assets/Gulnaz.jpeg"
                          alt="Prof. Gulnaz Thakur"
                          style={{ objectPosition: 'center 20%' }}
                          onError={e => {
                            const el = e.currentTarget as HTMLImageElement;
                            el.style.display = 'none';
                            const fb = el.nextElementSibling as HTMLElement;
                            if (fb) fb.style.display = 'flex';
                          }}
                        />
                        <span className="cred-avatar-fallback" style={{ display: 'none' }}>
                          GT
                        </span>
                      </div>
                      {/* Name + Role */}
                      <div className="cred-card-text">
                        <span className="cred-name cred-name-guide">Prof. Gulnaz Thakur</span>
                        <span className="cred-role cred-role-guide">Technical Guide</span>
                      </div>

                      {/* Guide Badge */}
                      <span className="cred-guide-badge" title="Faculty Technical Guide">
                        Faculty Guide
                      </span>
                    </div>
                  </div>
                </div>

                {/* ── Technical Team Section ── */}
                <div className="cred-section-group">
                  <span className="cred-sublabel">TECHNICAL TEAM</span>

                  {/* ── Developer cards ── */}
                  <div className="cred-cards-row">
                    {[
                      { name: 'Aditya Pathade', role: 'Technical Team',  img: '/assets/Aditya.jpeg', pos: 'center 65%' },
                      { name: 'Ankur Jagtap',   role: 'Technical Team',  img: '/assets/Ankur.jpeg',  pos: 'center 20%' },
                      { name: 'Yash Kharche',   role: 'Technical Team',  img: '/assets/Yash.jpeg',   pos: 'center 45%' },
                    ].map(({ name, role, img, pos }) => (
                    <div
                      key={name}
                      className="cred-card"
                      onMouseMove={e => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
                        const my = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
                        e.currentTarget.style.setProperty('--mx', `${mx.toFixed(1)}px`);
                        e.currentTarget.style.setProperty('--my', `${my.toFixed(1)}px`);
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.setProperty('--mx', '0px');
                        e.currentTarget.style.setProperty('--my', '0px');
                      }}
                    >
                      {/* Avatar */}
                      <div className="cred-avatar">
                        <img
                          src={img}
                          alt={name}
                          style={{ objectPosition: pos }}
                          onError={e => {
                            const el = e.currentTarget as HTMLImageElement;
                            el.style.display = 'none';
                            const fb = el.nextElementSibling as HTMLElement;
                            if (fb) fb.style.display = 'flex';
                          }}
                        />
                        {/* fallback initials shown if image 404s */}
                        <span className="cred-avatar-fallback" style={{ display: 'none' }}>
                          {name.split(' ').map(w => w[0]).join('')}
                        </span>
                      </div>
                      {/* Name + Role */}
                      <div className="cred-card-text">
                        <span className="cred-name">{name}</span>
                        <span className="cred-role">{role}</span>
                      </div>

                      {/* ADITYA PATHADE: Gold AI Fusion Reactor (38px) */}
                      {name.includes('Aditya') && (
                        <span className="cred-holo-core" title="AI Fusion Reactor • Technical Head" aria-hidden="true">
                          <span className="cred-holo-inner">
                            <svg viewBox="0 0 40 40" className="cred-holo-svg" fill="none">
                              <defs>
                                <radialGradient id="adityaCoreGrad" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="#ffffff" />
                                  <stop offset="30%" stopColor="#fef08a" />
                                  <stop offset="65%" stopColor="#f59e0b" />
                                  <stop offset="100%" stopColor="#78350f" stopOpacity="0.3" />
                                </radialGradient>
                                <linearGradient id="adityaScanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0" />
                                  <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.6" />
                                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                                </linearGradient>
                                <linearGradient id="adityaRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.9" />
                                  <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.2" />
                                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.9" />
                                </linearGradient>
                              </defs>
                              {/* Layer 7: Shockwave Burst */}
                              <circle cx="20" cy="20" r="5" stroke="rgba(245, 158, 11, 0.7)" fill="none" className="holo-burst" />
                              {/* Layer 2: Outer Energy Orbit */}
                              <g className="holo-ring-cw">
                                <circle cx="20" cy="20" r="16.5" stroke="url(#adityaRingGrad)" strokeWidth="1.2" strokeDasharray="7 3 2 3" />
                                <circle cx="20" cy="3.5" r="1.8" fill="#ffffff" className="holo-node-1" />
                                <circle cx="36.5" cy="20" r="1.5" fill="#fbbf24" className="holo-node-2" />
                                <circle cx="20" cy="36.5" r="1.5" fill="#f59e0b" className="holo-node-3" />
                                <circle cx="3.5" cy="20" r="1.3" fill="#fbbf24" />
                                <circle cx="31.7" cy="8.3" r="1.4" fill="#ffffff" className="holo-extra-node" />
                              </g>
                              {/* Layer 5: Laser Scanning Arc */}
                              <g className="holo-scanner">
                                <path d="M 20 3.5 A 16.5 16.5 0 0 1 36.5 20" stroke="url(#adityaScanGrad)" strokeWidth="1.8" strokeLinecap="round" />
                                <circle cx="36.5" cy="20" r="2.2" fill="#ffffff" filter="drop-shadow(0 0 4px #fbbf24)" />
                              </g>
                              {/* Layer 3: Second Elliptical Orbit */}
                              <g className="holo-ring-ccw">
                                <ellipse cx="20" cy="20" rx="11.5" ry="7.5" transform="rotate(-28 20 20)" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1" strokeDasharray="10 5" />
                                <circle cx="20" cy="31.5" r="1.4" fill="#ffffff" filter="drop-shadow(0 0 3px #fde047)" />
                              </g>
                              {/* Layer 4: Crosshairs */}
                              <line x1="20" y1="7" x2="20" y2="9.5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                              <line x1="20" y1="30.5" x2="20" y2="33" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                              <line x1="7" y1="20" x2="9.5" y2="20" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                              <line x1="30.5" y1="20" x2="33" y2="20" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
                              {/* Layer 1: Fusion Core */}
                              <circle cx="20" cy="20" r="5.2" fill="url(#adityaCoreGrad)" className="holo-pulse-core" />
                              <circle cx="20" cy="20" r="2" fill="#ffffff" />
                            </svg>
                          </span>
                        </span>
                      )}

                      {/* ANKUR JAGTAP: Quantum Circuit Scanner Reactor (38px) */}
                      {name.includes('Ankur') && (
                        <span className="cred-holo-core" title="Quantum Circuit Systems Core • Technical Head" aria-hidden="true">
                          <span className="cred-holo-inner">
                            <svg viewBox="0 0 40 40" className="cred-holo-svg" fill="none">
                              <defs>
                                <radialGradient id="ankurCoreGrad" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="#ffffff" />
                                  <stop offset="35%" stopColor="#67e8f9" />
                                  <stop offset="70%" stopColor="#f59e0b" />
                                  <stop offset="100%" stopColor="#78350f" stopOpacity="0.3" />
                                </radialGradient>
                                <linearGradient id="ankurScanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0" />
                                  <stop offset="60%" stopColor="#67e8f9" stopOpacity="0.5" />
                                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                                </linearGradient>
                              </defs>
                              {/* Layer 7: Micro Energy Shockwave */}
                              <circle cx="20" cy="20" r="5" stroke="rgba(103, 232, 249, 0.7)" fill="none" className="holo-burst" />
                              {/* Layer 2: Hex Circuit Orbit + External Traces */}
                              <g className="holo-ring-cw">
                                <circle cx="20" cy="20" r="16.5" stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1.2" strokeDasharray="5 3" />
                                <line x1="20" y1="3.5" x2="20" y2="0.5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
                                <line x1="34.3" y1="11.7" x2="36.8" y2="10.2" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
                                <line x1="34.3" y1="28.3" x2="36.8" y2="29.8" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
                                <line x1="20" y1="36.5" x2="20" y2="39.5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
                                <line x1="5.7" y1="28.3" x2="3.2" y2="29.8" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
                                <line x1="5.7" y1="11.7" x2="3.2" y2="10.2" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
                                <circle cx="20" cy="3.5" r="1.6" fill="#67e8f9" className="holo-node-1" />
                                <circle cx="34.3" cy="28.3" r="1.5" fill="#fbbf24" className="holo-node-2" />
                                <circle cx="5.7" cy="28.3" r="1.5" fill="#67e8f9" className="holo-node-3" />
                                <circle cx="34.3" cy="11.7" r="1.3" fill="#fbbf24" />
                                <circle cx="5.7" cy="11.7" r="1.4" fill="#ffffff" className="holo-extra-node" />
                              </g>
                              {/* Layer 5: Sweeping 360° Radar Beam */}
                              <g className="holo-scanner">
                                <line x1="20" y1="20" x2="20" y2="4" stroke="url(#ankurScanGrad)" strokeWidth="2" strokeLinecap="round" />
                                <circle cx="20" cy="4" r="2.2" fill="#ffffff" filter="drop-shadow(0 0 4px #67e8f9)" />
                              </g>
                              {/* Layer 3: Concentric Inner Resonance Ring */}
                              <circle cx="20" cy="20" r="11" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" strokeDasharray="3 4" className="holo-ring-ccw" />
                              {/* Layer 1: Diamond Matrix Core */}
                              <rect x="16.5" y="16.5" width="7" height="7" transform="rotate(45 20 20)" fill="url(#ankurCoreGrad)" className="holo-pulse-core" />
                              <circle cx="20" cy="20" r="1.8" fill="#ffffff" />
                            </svg>
                          </span>
                        </span>
                      )}

                      {/* YASH KHARCHE: Cybernetic Code Engine Reactor (38px) */}
                      {name.includes('Yash') && (
                        <span className="cred-holo-core" title="Cybernetic Code Engine • Developer & Tech Lead" aria-hidden="true">
                          <span className="cred-holo-inner">
                            <svg viewBox="0 0 40 40" className="cred-holo-svg" fill="none">
                              <defs>
                                <radialGradient id="yashCoreGrad" cx="50%" cy="50%" r="50%">
                                  <stop offset="0%" stopColor="#ffffff" />
                                  <stop offset="35%" stopColor="#fde047" />
                                  <stop offset="70%" stopColor="#f59e0b" />
                                  <stop offset="100%" stopColor="#78350f" stopOpacity="0.3" />
                                </radialGradient>
                                <linearGradient id="yashBracketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#fbbf24" />
                                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.7" />
                                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
                                </linearGradient>
                                <linearGradient id="yashScanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0" />
                                  <stop offset="80%" stopColor="#fde047" stopOpacity="0.6" />
                                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                                </linearGradient>
                              </defs>
                              {/* Layer 7: Micro Energy Shockwave */}
                              <circle cx="20" cy="20" r="5" stroke="rgba(245, 158, 11, 0.7)" fill="none" className="holo-burst" />
                              {/* Layer 2: Code Bracket Circuit Arcs */}
                              <g className="holo-ring-ccw">
                                <path d="M 11.5 8.5 A 16.5 16.5 0 0 0 11.5 31.5" stroke="url(#yashBracketGrad)" strokeWidth="1.4" strokeLinecap="round" />
                                <path d="M 28.5 8.5 A 16.5 16.5 0 0 1 28.5 31.5" stroke="url(#yashBracketGrad)" strokeWidth="1.4" strokeLinecap="round" />
                                <circle cx="28.5" cy="8.5" r="1.6" fill="#ffffff" className="holo-node-1" />
                                <circle cx="11.5" cy="31.5" r="1.6" fill="#ffffff" className="holo-node-2" />
                                <circle cx="11.5" cy="8.5" r="1.4" fill="#fbbf24" className="holo-node-3" />
                                <circle cx="28.5" cy="31.5" r="1.4" fill="#fbbf24" />
                                <circle cx="20" cy="3.5" r="1.4" fill="#ffffff" className="holo-extra-node" />
                              </g>
                              {/* Layer 5: Code Laser Scanner */}
                              <g className="holo-scanner">
                                <path d="M 20 3.5 A 16.5 16.5 0 0 1 36.5 20" stroke="url(#yashScanGrad)" strokeWidth="1.6" strokeLinecap="round" />
                                <circle cx="36.5" cy="20" r="2.2" fill="#ffffff" filter="drop-shadow(0 0 4px #fde047)" />
                              </g>
                              {/* Layer 3: Inner Data Orbit */}
                              <g className="holo-ring-cw">
                                <circle cx="20" cy="20" r="11.5" stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1" strokeDasharray="4 3" />
                                <circle cx="20" cy="8.5" r="1.6" fill="#fde047" filter="drop-shadow(0 0 3px #f59e0b)" />
                              </g>
                              {/* Layer 1: Code Core with Precision < > Glyph */}
                              <circle cx="20" cy="20" r="6" fill="url(#yashCoreGrad)" className="holo-pulse-core" />
                              <path d="M 17.5 18 L 15.8 20 L 17.5 22" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M 22.5 18 L 24.2 20 L 22.5 22" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                              <circle cx="20" cy="20" r="0.9" fill="#0f172a" />
                            </svg>
                          </span>
                        </span>
                      )}
                    </div>
                  ))}
                  </div>{/* end cred-cards-row */}
                </div>{/* end cred-section-group */}
              </div>{/* end cred-text-block */}
            </div>{/* end cred-top-row */}

          </div>{/* end cred-container */}
        </div>

        {/* ── Bottom bar: copyright · back to top ──────────────────────── */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-y-3 gap-x-4 text-[11px] text-slate-500">
          <span className="shrink-0 text-center sm:text-left leading-relaxed">
            © {new Date().getFullYear()} Entrepreneurship Cell&nbsp;•&nbsp;Trinity Academy of Engineering, Pune.
          </span>

          <button
            onClick={scrollToTop}
            id="footer-back-to-top-btn"
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
