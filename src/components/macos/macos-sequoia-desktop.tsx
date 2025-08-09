/**
 * macOS 15 Sequoia Desktop Environment
 * 
 * Complete Sequoia desktop experience with:
 * - Authentic Sequoia wallpaper
 * - Proper desktop icons with Sequoia styling
 * - Window management system
 * - Sequoia-style dock and menu bar
 * - Realistic desktop interactions
 */

import { useState } from "react";
import { MacOSSequoiaMenuBar } from "./macos-sequoia-menu-bar";
import { MacOSSequoiaDock } from "./macos-sequoia-dock";
import { MacOSSequoiaWindow } from "./macos-sequoia-window";
import { MacOSTerminal } from "./macos-terminal";
import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { ProfessionalResume } from "@/components/portfolio/professional-resume";
import { 
  User, 
  Code, 
  Briefcase, 
  FolderOpen, 
  Mail, 
  Award,
  Terminal,
  Search,
  FileText
} from "lucide-react";

interface WindowState {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  content: React.ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export function MacOSSequoiaDesktop() {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [windows, setWindows] = useState<WindowState[]>([
    {
      id: "about",
      title: "About Me",
      icon: User,
      content: <AboutSection />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 100, y: 100 },
      size: { width: 900, height: 600 }
    },
    {
      id: "skills",
      title: "Technical Skills",
      icon: Code,
      content: <SkillsSection />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 150, y: 120 },
      size: { width: 800, height: 700 }
    },
    {
      id: "experience",
      title: "Work Experience",
      icon: Briefcase,
      content: <ExperienceSection />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 200, y: 140 },
      size: { width: 1000, height: 800 }
    },
    {
      id: "projects",
      title: "Featured Projects",
      icon: FolderOpen,
      content: <ProjectsSection />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 120, y: 80 },
      size: { width: 1100, height: 900 }
    },
    {
      id: "contact",
      title: "Contact Information",
      icon: Mail,
      content: <ContactSection />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 250, y: 160 },
      size: { width: 700, height: 500 }
    },
    {
      id: "hero",
      title: "Professional Summary",
      icon: Award,
      content: <HeroSection />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 80, y: 60 },
      size: { width: 1000, height: 700 }
    },
    {
      id: "terminal",
      title: "Terminal",
      icon: Terminal,
      content: <MacOSTerminal />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 300, y: 200 },
      size: { width: 800, height: 600 }
    },
    {
      id: "resume",
      title: "Professional Resume",
      icon: FileText,
      content: <ProfessionalResume />,
      isOpen: false,
      isMinimized: false,
      zIndex: 1,
      position: { x: 150, y: 100 },
      size: { width: 900, height: 700 }
    }
  ]);

  const [nextZIndex, setNextZIndex] = useState(10);

  const openWindow = (windowId: string) => {
    setWindows(prev => prev.map(window => 
      window.id === windowId 
        ? { ...window, isOpen: true, isMinimized: false, zIndex: nextZIndex }
        : window
    ));
    setNextZIndex(prev => prev + 1);
  };

  const closeWindow = (windowId: string) => {
    setWindows(prev => prev.map(window => 
      window.id === windowId 
        ? { ...window, isOpen: false }
        : window
    ));
  };

  const minimizeWindow = (windowId: string) => {
    setWindows(prev => prev.map(window => 
      window.id === windowId 
        ? { ...window, isMinimized: true }
        : window
    ));
  };

  const focusWindow = (windowId: string) => {
    setWindows(prev => prev.map(window => 
      window.id === windowId 
        ? { ...window, zIndex: nextZIndex, isMinimized: false }
        : window
    ));
    setNextZIndex(prev => prev + 1);
  };

  const updateWindowPosition = (windowId: string, position: { x: number; y: number }) => {
    setWindows(prev => prev.map(window => 
      window.id === windowId 
        ? { ...window, position }
        : window
    ));
  };

  const updateWindowSize = (windowId: string, size: { width: number; height: number }) => {
    setWindows(prev => prev.map(window => 
      window.id === windowId 
        ? { ...window, size }
        : window
    ));
  };

  // Modern desktop icons matching second image style
  const desktopIcons = [
    { id: "about", name: "About Me", icon: User, color: "bg-blue-500", bgColor: "bg-white" },
    { id: "skills", name: "Skills", icon: Code, color: "bg-green-500", bgColor: "bg-white" },
    { id: "experience", name: "Experience", icon: Briefcase, color: "bg-purple-500", bgColor: "bg-white" },
    { id: "projects", name: "Projects", icon: FolderOpen, color: "bg-orange-500", bgColor: "bg-white" },
    { id: "contact", name: "Contact", icon: Mail, color: "bg-red-500", bgColor: "bg-white" },
    { id: "hero", name: "Summary", icon: Award, color: "bg-yellow-500", bgColor: "bg-white" },
    { id: "resume", name: "Resume", icon: FileText, color: "bg-indigo-500", bgColor: "bg-white" }
  ];



  return (
    <div className="h-screen relative overflow-hidden">
      {/* macOS Sequoia Wallpaper - Optimized for 1920x1080 */}
      <div className="absolute inset-0">
        {/* Base gradient matching Sequoia aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" />
        
        {/* Sequoia-style flowing shapes optimized for 1920x1080 */}
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 1920 1080" fill="none" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="sequoiaFlow1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" stopOpacity="0.8" />
                <stop offset="30%" stopColor="#3730a3" stopOpacity="0.6" />
                <stop offset="70%" stopColor="#1e40af" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="sequoiaFlow2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#581c87" stopOpacity="0.7" />
                <stop offset="40%" stopColor="#7c3aed" stopOpacity="0.5" />
                <stop offset="80%" stopColor="#3b82f6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#1e293b" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="sequoiaFlow3" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#1e40af" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#581c87" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            {/* Flowing abstract shapes for 1920x1080 */}
            <path d="M0,200 Q480,100 960,200 Q1440,300 1920,200 L1920,1080 L0,1080 Z" fill="url(#sequoiaFlow1)" />
            <path d="M0,400 Q480,600 960,400 Q1440,200 1920,400 L1920,1080 L0,1080 Z" fill="url(#sequoiaFlow2)" />
            <path d="M0,600 Q480,500 960,600 Q1440,700 1920,600 L1920,1080 L0,1080 Z" fill="url(#sequoiaFlow3)" />
          </svg>
        </div>
        
        {/* Subtle animated elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/5 left-1/5 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0s', animationDuration: '6s' }} />
          <div className="absolute top-2/5 right-1/4 w-32 h-32 bg-purple-500/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s', animationDuration: '8s' }} />
          <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-indigo-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s', animationDuration: '7s' }} />
          <div className="absolute bottom-1/5 right-1/5 w-36 h-36 bg-slate-500/12 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s', animationDuration: '9s' }} />
        </div>
        
        {/* Sequoia-style texture overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px'
          }} />
        </div>
        
        {/* Professional vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20" />
      </div>
      
      {/* Menu Bar */}
      <MacOSSequoiaMenuBar 
        onMenuClick={(action) => {
          if (action === 'about') openWindow('about');
          else if (action === 'terminal') openWindow('terminal');
          else if (action === 'help') openWindow('hero');
          else if (action === 'apple') openWindow('hero'); // Apple logo opens summary
          else if (action === 'search') setShowSearch(true); // Search functionality
        }}
      />
      
      {/* Desktop Icons - Responsive Grid */}
      <div className="absolute inset-0 pt-8 px-4 md:px-8">
        {/* Mobile: Show iPhone-style grid */}
        <div className="md:hidden">
          <div className="grid grid-cols-4 gap-4 mt-16 max-w-sm mx-auto">
            {desktopIcons.map((icon) => {
              const IconComponent = icon.icon;
              return (
                <div
                  key={icon.id}
                  className="cursor-pointer group"
                  onTouchStart={() => openWindow(icon.id)}
                  onClick={() => openWindow(icon.id)}
                >
                  <div className="flex flex-col items-center p-2">
                    {/* Modern iOS-style app icon matching second image */}
                    <div className={`w-14 h-14 ${icon.bgColor} rounded-2xl flex items-center justify-center mb-1 shadow-lg group-active:scale-95 transition-transform duration-150`}>
                      <div className={`w-10 h-10 ${icon.color} rounded-xl flex items-center justify-center`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <span className="text-white text-xs font-medium text-center leading-tight drop-shadow-sm">
                      {icon.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop: Responsive macOS layout */}
        <div className="hidden md:block">
          <div className="absolute left-4 lg:left-8 xl:left-12 top-20 space-y-4">
            {desktopIcons.map((icon, index) => {
              const IconComponent = icon.icon;
              const row = Math.floor(index / 2);
              const col = index % 2;
              
              return (
                <div
                  key={icon.id}
                  className="cursor-pointer group absolute"
                  style={{ 
                    left: col * 120,
                    top: row * 100,
                    maxHeight: 'calc(100vh - 200px)'
                  }}
                  onDoubleClick={() => openWindow(icon.id)}
                >
                  <div className="flex flex-col items-center p-3 rounded-xl hover:bg-white/5 transition-all duration-200">
                    {/* Modern macOS-style app icon with responsive sizing */}
                    <div className={`w-14 h-14 lg:w-16 lg:h-16 ${icon.bgColor} rounded-2xl flex items-center justify-center mb-2 shadow-lg group-hover:scale-105 transition-transform duration-200`}>
                      <div className={`w-10 h-10 lg:w-12 lg:h-12 ${icon.color} rounded-xl flex items-center justify-center`}>
                        <IconComponent className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                      </div>
                    </div>
                    <span className="text-white text-xs lg:text-sm font-medium text-center max-w-20 leading-tight drop-shadow-sm">
                      {icon.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Windows */}
      {windows.map((window) => (
        window.isOpen && !window.isMinimized && (
          <MacOSSequoiaWindow
            key={window.id}
            id={window.id}
            title={window.title}
            icon={window.icon}
            content={window.content}
            position={window.position}
            size={window.size}
            zIndex={window.zIndex}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onFocus={() => focusWindow(window.id)}
            onPositionChange={(position) => updateWindowPosition(window.id, position)}
            onSizeChange={(size) => updateWindowSize(window.id, size)}
          />
        )
      ))}
      
      {/* Search Overlay */}
      {showSearch && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-60 flex items-start justify-center pt-32">
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 w-96 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Search className="w-5 h-5 text-gray-600" />
              <input
                type="text"
                placeholder="Search portfolio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 outline-none text-lg"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setShowSearch(false);
                    setSearchQuery("");
                  } else if (e.key === 'Enter' && searchQuery.trim()) {
                    // Search through portfolio sections
                    const query = searchQuery.toLowerCase();
                    if (query.includes('about') || query.includes('me')) openWindow('about');
                    else if (query.includes('skill') || query.includes('tech')) openWindow('skills');
                    else if (query.includes('experience') || query.includes('work')) openWindow('experience');
                    else if (query.includes('project') || query.includes('portfolio')) openWindow('projects');
                    else if (query.includes('contact') || query.includes('email')) openWindow('contact');
                    else if (query.includes('summary') || query.includes('hero')) openWindow('hero');
                    else if (query.includes('terminal') || query.includes('command')) openWindow('terminal');
                    else openWindow('about'); // Default to about
                    setShowSearch(false);
                    setSearchQuery("");
                  }
                }}
              />
            </div>
            <div className="text-sm text-gray-500">
              Try searching: "about me", "skills", "projects", "contact", "terminal"
            </div>
            <div className="mt-4 text-xs text-gray-400">
              Press Enter to search • Press Escape to close
            </div>
          </div>
        </div>
      )}

      {/* Dock */}
      <MacOSSequoiaDock 
        windows={windows}
        onWindowOpen={openWindow}
        onWindowFocus={focusWindow}
      />
    </div>
  );
}