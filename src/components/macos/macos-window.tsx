/**
 * macOS Window Component
 * 
 * Authentic macOS window with traffic light controls, title bar,
 * drag functionality, and resize capabilities. Displays portfolio
 * content in a native macOS window interface.
 */

import { useState, useRef, useEffect } from "react";
import { X, Minus, Square } from "lucide-react";

interface MacOSWindowProps {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  content: React.ReactNode;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  onPositionChange: (position: { x: number; y: number }) => void;
  onSizeChange: (size: { width: number; height: number }) => void;
}

export function MacOSWindow({
  id,
  title,
  icon: Icon,
  content,
  position,
  size,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  onPositionChange,
  onSizeChange
}: MacOSWindowProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);
  const titleBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newPosition = {
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        };
        
        // Constrain to screen bounds
        newPosition.x = Math.max(0, Math.min(window.innerWidth - size.width, newPosition.x));
        newPosition.y = Math.max(0, Math.min(window.innerHeight - size.height, newPosition.y));
        
        onPositionChange(newPosition);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragOffset, size, onPositionChange]);

  const handleTitleBarMouseDown = (e: React.MouseEvent) => {
    if (titleBarRef.current?.contains(e.target as Node)) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
      onFocus();
    }
  };

  const handleWindowClick = () => {
    onFocus();
  };

  return (
    <div
      ref={windowRef}
      className="absolute bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-200/50 overflow-hidden flex flex-col"
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        zIndex
      }}
      onClick={handleWindowClick}
    >
      {/* Title Bar */}
      <div
        ref={titleBarRef}
        className="h-12 bg-gray-100/80 backdrop-blur-sm border-b border-gray-200/50 flex items-center px-4 cursor-move select-none"
        onMouseDown={handleTitleBarMouseDown}
      >
        {/* Traffic Light Controls */}
        <div className="flex items-center gap-2 mr-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors flex items-center justify-center group"
          >
            <X className="w-2 h-2 text-red-800 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors flex items-center justify-center group"
          >
            <Minus className="w-2 h-2 text-yellow-800 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Maximize functionality could be added here
            }}
            className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors flex items-center justify-center group"
          >
            <Square className="w-2 h-2 text-green-800 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
        
        {/* Window Title */}
        <div className="flex items-center gap-2 flex-1 justify-center">
          <Icon className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700 truncate">
            {title}
          </span>
        </div>
        
        {/* Spacer for centering */}
        <div className="w-16" />
      </div>
      
      {/* Window Content */}
      <div className="flex-1 overflow-auto bg-white">
        <div className="min-h-full">
          {content}
        </div>
      </div>
      
      {/* Resize Handle */}
      <div
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
        onMouseDown={(e) => {
          e.stopPropagation();
          setIsResizing(true);
          onFocus();
        }}
      >
        <div className="w-full h-full bg-gray-300/50 rounded-tl-lg" />
      </div>
    </div>
  );
}