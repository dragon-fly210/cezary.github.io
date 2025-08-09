/**
 * macOS Dock Component
 * 
 * Authentic macOS dock with app icons, hover effects, and window management.
 * Features the classic dock magnification effect and smooth animations.
 * Displays portfolio sections as dock applications.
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
  Trash2
} from "lucide-react";

interface WindowState {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  isOpen: boolean;
  isMinimized: boolean;
}

interface MacOSDockProps {
  windows: WindowState[];
  onWindowOpen: (windowId: string) => void;
  onWindowFocus: (windowId: string) => void;
}

export function MacOSDock({ windows, onWindowOpen, onWindowFocus }: MacOSDockProps) {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  const dockApps = [
    { id: "hero", name: "Summary", icon: Award, color: "bg-gradient-to-br from-yellow-400 to-orange-500" },
    { id: "about", name: "About Me", icon: User, color: "bg-gradient-to-br from-blue-400 to-blue-600" },
    { id: "skills", name: "Skills", icon: Code, color: "bg-gradient-to-br from-green-400 to-green-600" },
    { id: "experience", name: "Experience", icon: Briefcase, color: "bg-gradient-to-br from-purple-400 to-purple-600" },
    { id: "projects", name: "Projects", icon: FolderOpen, color: "bg-gradient-to-br from-pink-400 to-pink-600" },
    { id: "contact", name: "Contact", icon: Mail, color: "bg-gradient-to-br from-red-400 to-red-600" },
    { id: "terminal", name: "Terminal", icon: Terminal, color: "bg-gradient-to-br from-gray-700 to-gray-900" },
    { id: "trash", name: "Trash", icon: Trash2, color: "bg-gradient-to-br from-gray-400 to-gray-600" }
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
    
    if (distance === 0) return 1.5;
    if (distance === 1) return 1.3;
    if (distance === 2) return 1.1;
    return 1;
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-white/10 backdrop-blur-2xl rounded-2xl p-2 border border-white/20 shadow-2xl">
        <div className="flex items-end gap-1 px-2">
          {dockApps.map((app, index) => {
            const Icon = app.icon;
            const window = windows.find(w => w.id === app.id);
            const isActive = window?.isOpen && !window?.isMinimized;
            const scale = getIconScale(app.id, index);
            
            return (
              <div
                key={app.id}
                className="relative flex flex-col items-center group"
                onMouseEnter={() => setHoveredIcon(app.id)}
                onMouseLeave={() => setHoveredIcon(null)}
              >
                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="bg-gray-900/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {app.name}
                  </div>
                </div>
                
                {/* App Icon */}
                <button
                  onClick={() => handleIconClick(app.id)}
                  className="relative transition-all duration-200 ease-out"
                  style={{
                    transform: `scale(${scale}) translateY(${(scale - 1) * -10}px)`
                  }}
                >
                  <div className={`w-12 h-12 ${app.color} rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow border border-white/20`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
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