/**
 * macOS Desktop Component
 * 
 * Main desktop interface with menu bar, desktop icons, and dock.
 * Manages window states and provides the core macOS desktop experience
 * for the portfolio showcase.
 */

import { useState } from "react";
import { MacOSMenuBar } from "./macos-menu-bar";
import { MacOSDock } from "./macos-dock";
import { MacOSWindow } from "./macos-window";
import { MacOSTerminal } from "./macos-terminal";
import { HeroSection } from "@/components/portfolio/hero-section";
import { AboutSection } from "@/components/portfolio/about-section";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { 
  User, 
  Code, 
  Briefcase, 
  FolderOpen, 
  Mail, 
  Award,
  Terminal,
  FileText,
  Apple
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

export function MacOSDesktop() {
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

  // Desktop icons
  const desktopIcons = [
    { id: "about", name: "About Me", icon: User, position: { x: 50, y: 100 } },
    { id: "skills", name: "Skills", icon: Code, position: { x: 50, y: 200 } },
    { id: "experience", name: "Experience", icon: Briefcase, position: { x: 50, y: 300 } },
    { id: "projects", name: "Projects", icon: FolderOpen, position: { x: 50, y: 400 } },
    { id: "contact", name: "Contact", icon: Mail, position: { x: 50, y: 500 } },
    { id: "hero", name: "Summary", icon: Award, position: { x: 50, y: 600 } },
    { id: "terminal", name: "Terminal", icon: Terminal, position: { x: 150, y: 100 } }
  ];

  return (
    <div className="h-screen relative overflow-hidden">
      {/* Apple-style Dynamic Wallpaper */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
        {/* Large Apple logo watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <Apple className="w-96 h-96 text-white" />
        </div>
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-16 h-16 transform rotate-12">
            <Apple className="w-full h-full text-white" />
          </div>
          <div className="absolute top-40 right-32 w-12 h-12 transform -rotate-12">
            <Apple className="w-full h-full text-white" />
          </div>
          <div className="absolute bottom-32 left-1/3 w-20 h-20 transform rotate-45">
            <Apple className="w-full h-full text-white" />
          </div>
          <div className="absolute bottom-20 right-20 w-14 h-14 transform -rotate-45">
            <Apple className="w-full h-full text-white" />
          </div>
        </div>
        
        {/* Dynamic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
      </div>
      
      {/* Menu Bar */}
      <MacOSMenuBar 
        onMenuClick={(action) => {
          if (action === 'about') openWindow('about');
          else if (action === 'terminal') openWindow('terminal');
          else if (action === 'help') openWindow('hero');
        }}
      />
      
      {/* Desktop Icons */}
      <div className="absolute inset-0 pt-8">
        {desktopIcons.map((icon) => {
          const IconComponent = icon.icon;
          return (
            <div
              key={icon.id}
              className="absolute cursor-pointer group"
              style={{ left: icon.position.x, top: icon.position.y }}
              onDoubleClick={() => openWindow(icon.id)}
            >
              <div className="flex flex-col items-center p-2 rounded-lg hover:bg-white/10 transition-colors">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-2 group-hover:bg-white/30 transition-colors border border-white/30">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <span className="text-white text-sm font-medium text-center max-w-20 leading-tight">
                  {icon.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Windows */}
      {windows.map((window) => (
        window.isOpen && !window.isMinimized && (
          <MacOSWindow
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
      
      {/* Dock */}
      <MacOSDock 
        windows={windows}
        onWindowOpen={openWindow}
        onWindowFocus={focusWindow}
      />
    </div>
  );
}