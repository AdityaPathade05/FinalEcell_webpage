import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  id?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  className = '',
  showLabel = false,
  id = 'theme-toggle'
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      id={id}
      onClick={toggleTheme}
      role="switch"
      aria-checked={!isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`theme-toggle-btn group relative inline-flex items-center gap-1.5 p-0.5 rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 cursor-pointer select-none ${
        isDark 
          ? 'bg-[#111218] border-white/15 hover:border-amber-400/40 shadow-inner shadow-black/60' 
          : 'bg-[#e9ecef] border-slate-300 hover:border-amber-500/50 shadow-inner shadow-slate-400/20'
      } ${className}`}
    >
      {/* Sliding Pill Track */}
      <div className="relative w-[52px] h-[26px] flex items-center justify-between px-1.5 rounded-full overflow-hidden">
        {/* Moon Icon (Dark Mode Side) */}
        <span 
          className={`flex items-center justify-center transition-all duration-300 z-0 ${
            isDark 
              ? 'text-amber-400/90 scale-100 opacity-90' 
              : 'text-slate-400 scale-90 opacity-40'
          }`}
          aria-hidden="true"
        >
          <Moon className="w-3.5 h-3.5" />
        </span>

        {/* Sun Icon (Light Mode Side) */}
        <span 
          className={`flex items-center justify-center transition-all duration-300 z-0 ${
            !isDark 
              ? 'text-amber-600 scale-100 opacity-100' 
              : 'text-slate-500 scale-90 opacity-40'
          }`}
          aria-hidden="true"
        >
          <Sun className="w-3.5 h-3.5" />
        </span>

        {/* Animated Sliding Thumb Knob */}
        <motion.div
          layout
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 32
          }}
          className={`absolute top-[2px] bottom-[2px] w-[22px] h-[22px] rounded-full flex items-center justify-center z-10 shadow-md transition-colors duration-300 ${
            isDark 
              ? 'left-[2px] bg-gradient-to-tr from-[#1e2029] to-[#2a2d3d] border border-amber-400/30 text-amber-300 shadow-black/50' 
              : 'left-[28px] bg-gradient-to-tr from-amber-400 to-amber-300 border border-amber-500/40 text-slate-950 shadow-amber-500/30'
          }`}
        >
          {isDark ? (
            <Moon className="w-2.5 h-2.5 text-amber-300 animate-pulse" />
          ) : (
            <Sun className="w-2.5 h-2.5 text-slate-950 font-bold" />
          )}
        </motion.div>
      </div>

      {showLabel && (
        <span className={`text-xs font-semibold pr-1.5 transition-colors ${
          isDark ? 'text-slate-300 group-hover:text-white' : 'text-slate-700 group-hover:text-slate-900'
        }`}>
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  );
};
