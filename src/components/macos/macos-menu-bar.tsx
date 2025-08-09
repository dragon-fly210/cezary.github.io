/**
 * macOS Menu Bar Component
 * 
 * Authentic macOS menu bar with Apple logo, app menu, and system controls.
 * Features current time, battery indicator, and other system status items
 * typical of macOS interface.
 */

import { useState, useEffect } from "react";
import { Apple, Wifi, Battery, Volume2 } from "lucide-react";

interface MacOSMenuBarProps {
  onMenuClick?: (action: string) => void;
}

export function MacOSMenuBar({ onMenuClick }: MacOSMenuBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-8 bg-black/20 backdrop-blur-xl border-b border-white/10 z-50 flex items-center justify-between px-4 text-white text-sm">
      {/* Left side - Apple logo and app menu */}
      <div className="flex items-center gap-4">
        <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors">
          <Apple className="w-4 h-4" />
        </button>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onMenuClick?.('about')}
            className="hover:bg-white/10 px-2 py-1 rounded transition-colors font-medium"
          >
            Portfolio
          </button>
          <button 
            onClick={() => onMenuClick?.('terminal')}
            className="hover:bg-white/10 px-2 py-1 rounded transition-colors"
          >
            File
          </button>
          <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors">
            Edit
          </button>
          <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors">
            View
          </button>
          <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors">
            Window
          </button>
          <button 
            onClick={() => onMenuClick?.('help')}
            className="hover:bg-white/10 px-2 py-1 rounded transition-colors"
          >
            Help
          </button>
        </div>
      </div>
      
      {/* Right side - System status */}
      <div className="flex items-center gap-3">
        <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors flex items-center gap-1">
          <Battery className="w-4 h-4" />
          <span className="text-xs">87%</span>
        </button>
        
        <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors">
          <Wifi className="w-4 h-4" />
        </button>
        
        <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors">
          <Volume2 className="w-4 h-4" />
        </button>
        
        <button className="hover:bg-white/10 px-2 py-1 rounded transition-colors text-right">
          <div className="text-xs leading-tight">
            <div>{formatDate(currentTime)}</div>
            <div>{formatTime(currentTime)}</div>
          </div>
        </button>
      </div>
    </div>
  );
}