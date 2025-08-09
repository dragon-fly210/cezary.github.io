/**
 * macOS 15 Sequoia Menu Bar Component
 * 
 * Authentic Sequoia menu bar with:
 * - Proper Sequoia styling and transparency
 * - Apple logo and app menus
 * - System status indicators
 * - Real-time clock and date
 * - Functional menu interactions
 */

import { useState, useEffect } from "react";
import { Apple, Wifi, Battery, Volume2, Search, Power, RotateCcw, Moon } from "lucide-react";

interface MacOSSequoiaMenuBarProps {
  onMenuClick?: (action: string) => void;
}

export function MacOSSequoiaMenuBar({ onMenuClick }: MacOSSequoiaMenuBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showAppleMenu, setShowAppleMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showAppleMenu && !(event.target as Element).closest('.apple-menu-container')) {
        setShowAppleMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showAppleMenu]);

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

  const handleSystemAction = (action: string) => {
    setShowAppleMenu(false);
    switch (action) {
      case 'sleep':
        // Simulate sleep - fade to black and back
        document.body.style.transition = 'opacity 1s ease-in-out';
        document.body.style.opacity = '0';
        setTimeout(() => {
          document.body.style.opacity = '1';
        }, 2000);
        break;
      case 'restart':
        // Simulate restart - reload page
        window.location.reload();
        break;
      case 'shutdown':
        // Simulate shutdown - fade to black
        document.body.style.transition = 'opacity 2s ease-in-out';
        document.body.style.opacity = '0';
        setTimeout(() => {
          document.body.innerHTML = '<div style="background: black; width: 100vw; height: 100vh; display: flex; align-items: center; justify-content: center; color: white; font-family: -apple-system;">System Shut Down</div>';
        }, 2000);
        break;
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 h-7 md:h-7 bg-black/20 backdrop-blur-2xl border-b border-white/10 z-50 flex items-center justify-between px-2 md:px-4 text-white text-xs md:text-sm font-medium">
      {/* Left side - Apple logo and app menu */}
      <div className="flex items-center gap-6 relative">
        <div className="relative apple-menu-container">
          <button 
            onClick={() => setShowAppleMenu(!showAppleMenu)}
            className="hover:bg-white/10 px-2 py-1 rounded transition-colors flex items-center"
          >
            <Apple className="w-4 h-4" />
          </button>
          
          {/* Apple Menu Dropdown */}
          {showAppleMenu && (
            <div className="absolute top-full left-0 mt-1 w-64 bg-white/95 backdrop-blur-xl rounded-lg shadow-2xl border border-white/20 py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-200/50">
                <p className="text-sm font-semibold text-gray-800">About This Mac</p>
                <p className="text-xs text-gray-600">macOS Sequoia Portfolio</p>
              </div>
              
              <div className="py-1">
                <button 
                  onClick={() => handleSystemAction('sleep')}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-blue-50 flex items-center gap-3"
                >
                  <Moon className="w-4 h-4" />
                  Sleep
                </button>
                <button 
                  onClick={() => handleSystemAction('restart')}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-blue-50 flex items-center gap-3"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restart...
                </button>
                <button 
                  onClick={() => handleSystemAction('shutdown')}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-blue-50 flex items-center gap-3"
                >
                  <Power className="w-4 h-4" />
                  Shut Down...
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onMenuClick?.('about')}
            className="hover:bg-white/10 px-2 py-1 rounded transition-colors font-semibold"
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
        
        {/* Mobile: Just show Portfolio */}
        <div className="md:hidden">
          <button 
            onClick={() => onMenuClick?.('about')}
            className="hover:bg-white/10 px-2 py-1 rounded transition-colors font-semibold text-xs"
          >
            Portfolio
          </button>
        </div>
      </div>
      
      {/* Right side - System status */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <button 
          onClick={() => onMenuClick?.('search')}
          className="hover:bg-white/10 px-2 py-1 rounded transition-colors"
          title="Search"
        >
          <Search className="w-4 h-4" />
        </button>
        
        {/* Battery */}
        <button 
          className="hover:bg-white/10 px-2 py-1 rounded transition-colors flex items-center gap-1"
          title="Battery: 89%"
        >
          <Battery className="w-4 h-4" />
          <span className="text-xs">89%</span>
        </button>
        
        {/* WiFi */}
        <button 
          className="hover:bg-white/10 px-2 py-1 rounded transition-colors"
          title="WiFi Connected"
        >
          <Wifi className="w-4 h-4" />
        </button>
        
        {/* Volume */}
        <button 
          className="hover:bg-white/10 px-2 py-1 rounded transition-colors"
          title="Volume"
        >
          <Volume2 className="w-4 h-4" />
        </button>
        
        {/* Date and Time */}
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