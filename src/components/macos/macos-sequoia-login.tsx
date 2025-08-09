/**
 * macOS 15 Sequoia Authentic Login Screen
 * 
 * Pixel-perfect recreation of macOS Sequoia login interface with:
 * - Authentic Sequoia wallpaper background
 * - Proper user avatar styling
 * - Sequoia-style password input
 * - Authentic animations and transitions
 * - Real macOS login behavior
 */

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { ArrowRight, Eye, EyeOff, Apple } from "lucide-react";

interface MacOSSequoiaLoginProps {
  onLogin: () => void;
}

export function MacOSSequoiaLogin({ onLogin }: MacOSSequoiaLoginProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPasswordField, setShowPasswordField] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleUserClick = () => {
    setShowPasswordField(true);
  };

  const handleLogin = async () => {
    setIsLoading(true);
    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    onLogin();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && password.length > 0) {
      handleLogin();
    }
  };

  const handleSystemAction = (action: string) => {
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

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* macOS Sequoia Wallpaper - Optimized for 1920x1080 */}
      <div className="absolute inset-0">
        {/* Base gradient matching Sequoia aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" />
        
        {/* Sequoia-style flowing shapes optimized for 1920x1080 */}
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 1920 1080" fill="none" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="loginFlow1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" stopOpacity="0.8" />
                <stop offset="30%" stopColor="#3730a3" stopOpacity="0.6" />
                <stop offset="70%" stopColor="#1e40af" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="loginFlow2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#581c87" stopOpacity="0.7" />
                <stop offset="40%" stopColor="#7c3aed" stopOpacity="0.5" />
                <stop offset="80%" stopColor="#3b82f6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#1e293b" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="loginFlow3" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#1e40af" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#581c87" stopOpacity="0.5" />
              </linearGradient>
            </defs>
            {/* Flowing abstract shapes for 1920x1080 */}
            <path d="M0,200 Q480,100 960,200 Q1440,300 1920,200 L1920,1080 L0,1080 Z" fill="url(#loginFlow1)" />
            <path d="M0,400 Q480,600 960,400 Q1440,200 1920,400 L1920,1080 L0,1080 Z" fill="url(#loginFlow2)" />
            <path d="M0,600 Q480,500 960,600 Q1440,700 1920,600 L1920,1080 L0,1080 Z" fill="url(#loginFlow3)" />
          </svg>
        </div>
        
        {/* Subtle animated elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/5 left-1/5 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0s', animationDuration: '6s' }} />
          <div className="absolute top-2/5 right-1/4 w-32 h-32 bg-purple-500/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s', animationDuration: '8s' }} />
          <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-indigo-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s', animationDuration: '7s' }} />
          <div className="absolute bottom-1/5 right-1/5 w-36 h-36 bg-slate-500/12 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s', animationDuration: '9s' }} />
        </div>

      </div>

      {/* Clock and Date */}
      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-20">
        <div className="text-white">
          <div className="text-5xl md:text-7xl font-extralight tracking-wider mb-4" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>
            {formatTime(currentTime)}
          </div>
          <div className="text-xl md:text-2xl font-light opacity-95" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>
            {formatDate(currentTime)}
          </div>
        </div>
      </div>

      {/* Apple Icon Avatar - Moves from bottom to below clock when clicked */}
      <div className={`absolute left-1/2 transform -translate-x-1/2 z-20 transition-all duration-700 ease-out ${
        showPasswordField 
          ? 'top-1/2 -translate-y-16' 
          : 'bottom-20'
      }`}>
        <div 
          className="relative cursor-pointer transition-all duration-500 hover:scale-105"
          onClick={handleUserClick}
        >
          <div className="w-32 h-32 mx-auto bg-white/90 backdrop-blur-sm rounded-full ring-4 ring-white/20 shadow-2xl flex items-center justify-center">
            <Apple className="w-16 h-16 text-gray-800" />
          </div>
        </div>
      </div>

      {/* Password Field - Positioned below Apple avatar when shown */}
      <div className={`absolute left-1/2 transform -translate-x-1/2 z-20 transition-all duration-700 ease-out ${
        showPasswordField 
          ? 'top-1/2 translate-y-20 opacity-100' 
          : 'top-1/2 translate-y-8 opacity-0 pointer-events-none'
      }`}>
        <div className="relative w-80 mx-auto">
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full h-12 px-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg text-white text-center placeholder-white/50 focus:bg-white/15 focus:border-white/40 focus:ring-2 focus:ring-blue-400/30 transition-all duration-300 text-lg font-light"
              disabled={isLoading}
              autoFocus={showPasswordField}
            />
            
            {/* Show/Hide Password Button */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white/90 transition-colors p-1"
              disabled={isLoading}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          
          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={password.length === 0 || isLoading}
            className="mt-4 w-12 h-12 bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 shadow-lg mx-auto"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <ArrowRight className="w-5 h-5" />
            )}
          </button>
        </div>
        
        {/* Additional Options */}
        <div className="mt-8 space-y-3 text-center">
          <button className="text-white/80 hover:text-white text-sm font-medium transition-colors">
            Use Touch ID
          </button>
        </div>
      </div>

      {/* Click to continue hint */}
      {!showPasswordField && (
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 animate-pulse">
          <p className="text-white/60 text-sm font-medium">
            Click to continue
          </p>
        </div>
      )}
      

    </div>
  );
}