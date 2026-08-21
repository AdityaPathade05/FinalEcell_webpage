import React from "react";
import { FloatingDock, FloatingDockItem } from "./ui/floating-dock";
import {
  Home,
  Layers,
  Calendar,
  Users,
  Rocket,
  Mic,
  Mail,
  Instagram,
  Sparkles,
  Flame,
  ArrowUpRight
} from "lucide-react";

interface FloatingDockDemoProps {
  onOpenJoinModal?: () => void;
}

const IgniteDockIcon = () => (
  <div className="relative h-full w-full flex items-center justify-center group/ignite">
    {/* Fiery radial pulsing aura */}
    <div className="absolute -inset-1 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 opacity-70 blur-[3px] animate-pulse pointer-events-none" />
    
    {/* Animated Flame Icon with fiery glow */}
    <div className="relative z-10 flex items-center justify-center text-amber-300 group-hover/ignite:text-amber-200">
      <Flame className="h-full w-full drop-shadow-[0_0_8px_rgba(245,158,11,0.95)] animate-bounce" style={{ animationDuration: '2.2s' }} />
    </div>

    {/* Micro live energetic spark beacon */}
    <span className="absolute -top-1 -right-1 flex h-2 w-2 z-20">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-85" />
      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300 shadow-[0_0_6px_#fde047]" />
    </span>
  </div>
);

export default function FloatingDockDemo({ onOpenJoinModal }: FloatingDockDemoProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const links: FloatingDockItem[] = [
    {
      title: "Hero / Overview",
      icon: <Home className="h-full w-full" />,
      href: "#hero",
      onClick: () => scrollTo("hero"),
    },
    {
      title: "Ignite your Startup 🚀 (E-Cell Portal ↗)",
      icon: <IgniteDockIcon />,
      href: "https://ecell-tae.netlify.app/#/",
      highlight: true,
      onClick: () => window.open("https://ecell-tae.netlify.app/#/", "_blank", "noopener,noreferrer"),
    },
    {
      title: "Photo Gallery",
      icon: <Layers className="h-full w-full" />,
      href: "#gallery",
      onClick: () => scrollTo("gallery"),
    },
    {
      title: "Core Team (Anti-Gravity)",
      icon: <Users className="h-full w-full" />,
      href: "#team",
      onClick: () => scrollTo("team"),
    },
    {
      title: "Reels, Media & @ecell_tae",
      icon: <Instagram className="h-full w-full text-pink-400" />,
      href: "#media-hub",
      onClick: () => scrollTo("media-hub"),
    },
    {
      title: "Mentors & Speakers",
      icon: <Mic className="h-full w-full" />,
      href: "#speakers",
      onClick: () => scrollTo("speakers"),
    },
    {
      title: "Contact & Secretariat",
      icon: <Mail className="h-full w-full" />,
      href: "#contact",
      onClick: () => scrollTo("contact"),
    },
  ];

  return (
    <div className="w-auto h-auto">
      <FloatingDock
        orientation="vertical"
        items={links}
      />
    </div>
  );
}
