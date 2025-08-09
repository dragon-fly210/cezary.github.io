/**
 * macOS 15 Sequoia Loading Screen
 * 
 * Authentic macOS loading experience with:
 * - Apple logo with progress bar
 * - Sequoia wallpaper background
 * - Realistic loading animations
 * - System initialization messages
 */

import { useState, useEffect } from "react";
import { Apple } from "lucide-react";

interface MacOSSequoiaLoadingProps {
  onLoadingComplete: () => void;
}

export function MacOSSequoiaLoading({ onLoadingComplete }: MacOSSequoiaLoadingProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Starting up...");

  const loadingMessages = [
    "Starting up...",
    "Loading system extensions...",
    "Initializing portfolio components...",
    "Preparing desktop environment...",
    "Almost ready..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 15 + 5;
        
        // Update loading message based on progress
        const messageIndex = Math.floor((newProgress / 100) * loadingMessages.length);
        if (messageIndex < loadingMessages.length) {
          setLoadingText(loadingMessages[messageIndex]);
        }
        
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return newProgress;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Sequoia Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" />
        
        {/* Subtle animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* Loading Content */}
      <div className="relative z-10 text-center">
        {/* Apple Logo */}
        <div className="mb-16">
          <Apple className="w-20 h-20 text-white mx-auto opacity-90" />
        </div>
        
        {/* Progress Bar */}
        <div className="w-80 mx-auto mb-8">
          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        
        {/* Loading Text */}
        <p className="text-white/80 text-sm font-medium tracking-wide">
          {loadingText}
        </p>
        
        {/* Progress Percentage */}
        <p className="text-white/60 text-xs mt-2">
          {Math.round(progress)}%
        </p>
      </div>
      
      {/* Bottom Copyright */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <p className="text-white/40 text-xs">
          macOS Sequoia Portfolio Experience
        </p>
      </div>
    </div>
  );
}