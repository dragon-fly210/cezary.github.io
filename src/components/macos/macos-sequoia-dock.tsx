/**
 * macOS 15 Sequoia Dock Component
 * 
 * Authentic Sequoia dock with:
 * - Proper Sequoia styling and materials
 * - Realistic magnification effects
 * - App icons with proper spacing
 * - Smooth animations and transitions
 * - Active app indicators
 */

import { useState } from "react";
import { 
  User, 
  Code, 
  Briefcase, 
  FolderOpen, 
  Mail, 
  Award,
  Terminal,
  Trash2,
  FileText
} from "lucide-react";

interface WindowState {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  isOpen: boolean;
  isMinimized: boolean;
}

interface MacOSSequoiaDockProps {
  windows: WindowState[];
  onWindowOpen: (windowId: string) => void;
  onWindowFocus: (windowId: string) => void;
}

export function MacOSSequoiaDock({ windows, onWindowOpen, onWindowFocus }: MacOSSequoiaDockProps) {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  const dockApps = [
    { id: "hero", name: "Summary", icon: Award, color: "bg-yellow-500", bgColor: "bg-white" },
    { id: "about", name: "About Me", icon: User, color: "bg-blue-500", bgColor: "bg-white" },
    { id: "skills", name: "Skills", icon: Code, color: "bg-green-500", bgColor: "bg-white" },
    { id: "experience", name: "Experience", icon: Briefcase, color: "bg-purple-500", bgColor: "bg-white" },
    { id: "projects", name: "Projects", icon: FolderOpen, color: "bg-orange-500", bgColor: "bg-white" },
    { id: "contact", name: "Contact", icon: Mail, color: "bg-red-500", bgColor: "bg-white" },
    { id: "terminal", name: "Terminal", icon: Terminal, color: "bg-gray-800", bgColor: "bg-white" }
  ];

  const handleIconClick = (appId: string) => {
    const window = windows.find(w => w.id === appId);
    
    if (window) {
      if (window.isOpen && !window.isMinimized) {
        // Window is open and visible, focus it
        onWindowFocus(appId);
      } else {
        // Window is closed or minimized, open it
        onWindowOpen(appId);
      }
    } else if (appId === 'trash') {
      // Handle trash - show empty trash message
      console.log('Trash is empty');
    }
  };

  const getIconScale = (appId: string, index: number) => {
    if (!hoveredIcon) return 1;
    
    const hoveredIndex = dockApps.findIndex(app => app.id === hoveredIcon);
    const distance = Math.abs(index - hoveredIndex);
    
    // More subtle magnification for compact dock
    if (distance === 0) return 1.6; // Main hovered icon
    if (distance === 1) return 1.3; // Adjacent icons
    if (distance === 2) return 1.1; // Second-level neighbors
    return 1; // All other icons
  };

  return (
    <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 z-50 w-auto max-w-[95vw]">
      {/* Sequoia Dock Container - Much more compact */}
      <div className="bg-white/10 backdrop-blur-2xl rounded-xl p-1 border border-white/20 shadow-2xl" style={{ overflow: 'visible' }}>
        <div className="flex items-center gap-1 md:gap-1 px-1 justify-center" style={{ minHeight: '50px', paddingTop: '8px', overflow: 'visible' }}>
          {dockApps.map((app, index) => {
            const Icon = app.icon;
            const window = windows.find(w => w.id === app.id);
            const isActive = window?.isOpen && !window?.isMinimized;
            const scale = getIconScale(app.id, index);
            
            return (
              <div
                key={app.id}
                className="relative flex flex-col items-center group dock-icon-container"
                onMouseEnter={() => setHoveredIcon(app.id)}
                onMouseLeave={() => setHoveredIcon(null)}
                style={{
                  minWidth: '44px',
                  display: 'flex',
                  justifyContent: 'center',
                  overflow: 'visible',
                  zIndex: scale > 1 ? 10 : 1
                }}
              >
                {/* Tooltip - Fixed positioning above magnified icons */}
                <div 
                  className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                  style={{
                    bottom: `${60 + (scale - 1) * 25}px`,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 100
                  }}
                >
                  <div className="bg-gray-900/95 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap backdrop-blur-sm shadow-xl border border-white/20">
                    {app.name}
                    {/* Tooltip arrow */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900/95"></div>
                  </div>
                </div>
                
                {/* App Icon */}
                <button
                  onClick={() => handleIconClick(app.id)}
                  className="relative transition-all duration-200 ease-out"
                  style={{
                    transform: `scale(${scale}) translateY(${(scale - 1) * -15}px)`,
                    transformOrigin: 'bottom center',
                    zIndex: scale > 1 ? 20 : 1
                  }}
                >
                  {/* Icon Background - Better mobile sizing */}
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-10 md:h-10 ${app.bgColor} rounded-2xl flex items-center justify-center transition-all duration-200 flex-shrink-0`}
                       style={{
                         boxShadow: scale > 1 
                           ? `0 ${4 * scale}px ${8 * scale}px rgba(0, 0, 0, 0.3), 0 ${2 * scale}px ${4 * scale}px rgba(0, 0, 0, 0.2)`
                           : '0 2px 4px rgba(0, 0, 0, 0.1)'
                       }}>
                    <div className={`w-6 h-6 sm:w-8 sm:h-8 md:w-6 md:h-6 ${app.color} rounded-xl flex items-center justify-center transition-all duration-200`}>
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-4 md:h-4 text-white" />
                    </div>
                  </div>
                  
                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-sm" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}