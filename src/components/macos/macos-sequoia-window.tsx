/**
 * macOS 15 Sequoia Window Component
 * 
 * Authentic Sequoia window with:
 * - Proper Sequoia window styling
 * - Traffic light controls with Sequoia design
 * - Window management (drag, resize)
 * - Backdrop blur and transparency
 * - Smooth animations
 */

import { useState, useRef, useEffect } from "react";
import { X, Minus, Square } from "lucide-react";

interface MacOSSequoiaWindowProps {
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

export function MacOSSequoiaWindow({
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
}: MacOSSequoiaWindowProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isMaximized, setIsMaximized] = useState(false);
  const [previousState, setPreviousState] = useState({ position, size });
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
      } else if (isResizing) {
        const rect = windowRef.current?.getBoundingClientRect();
        if (rect) {
          const newWidth = Math.max(300, e.clientX - rect.left);
          const newHeight = Math.max(200, e.clientY - rect.top);
          
          // Constrain to screen bounds
          const maxWidth = window.innerWidth - position.x;
          const maxHeight = window.innerHeight - position.y;
          
          onSizeChange({
            width: Math.min(newWidth, maxWidth),
            height: Math.min(newHeight, maxHeight)
          });
        }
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
  }, [isDragging, isResizing, dragOffset, size, position, onPositionChange, onSizeChange]);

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

  const handleMaximize = () => {
    if (isMaximized) {
      // Restore to previous state
      onPositionChange(previousState.position);
      onSizeChange(previousState.size);
      setIsMaximized(false);
    } else {
      // Save current state and maximize
      setPreviousState({ position, size });
      onPositionChange({ x: 0, y: 28 }); // Account for menu bar
      onSizeChange({ 
        width: window.innerWidth, 
        height: window.innerHeight - 28 // Account for menu bar
      });
      setIsMaximized(true);
    }
  };

  return (
    <div
      ref={windowRef}
      className={`absolute bg-white/95 backdrop-blur-2xl ${isMaximized ? 'rounded-none' : 'rounded-xl'} shadow-2xl border border-white/20 overflow-hidden flex flex-col md:relative md:max-w-none max-w-[95vw] max-h-[90vh] transition-all duration-300`}
      style={{
        left: window.innerWidth < 768 ? '2.5vw' : position.x,
        top: window.innerWidth < 768 ? '5vh' : position.y,
        width: window.innerWidth < 768 ? '95vw' : size.width,
        height: window.innerWidth < 768 ? '90vh' : size.height,
        zIndex
      }}
      onClick={handleWindowClick}
    >
      {/* Sequoia Title Bar */}
      <div
        ref={titleBarRef}
        className="h-11 bg-white/80 backdrop-blur-sm border-b border-white/20 flex items-center px-4 cursor-move select-none"
        onMouseDown={handleTitleBarMouseDown}
      >
        {/* Traffic Light Controls */}
        <div className="flex items-center gap-2 mr-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors flex items-center justify-center group shadow-sm"
          >
            <X className="w-2 h-2 text-red-800 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors flex items-center justify-center group shadow-sm"
          >
            <Minus className="w-2 h-2 text-yellow-800 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleMaximize();
            }}
            className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors flex items-center justify-center group shadow-sm"
          >
            <Square className="w-2 h-2 text-green-800 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
        
        {/* Window Title */}
        <div className="flex items-center gap-3 flex-1 justify-center">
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