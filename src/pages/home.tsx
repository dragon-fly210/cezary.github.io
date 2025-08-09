/**
 * Cezary Patryk Powala - macOS 15 Sequoia Portfolio Experience
 * 
 * Complete macOS Sequoia experience with authentic login, loading, and desktop.
 * Provides a pixel-perfect recreation of macOS Sequoia interface for portfolio showcase.
 * 
 * Features:
 * - Authentic macOS Sequoia login screen
 * - Loading screen with Apple logo and progress
 * - Complete Sequoia desktop environment
 * - Realistic window management and interactions
 * - Sequoia-style dock, menu bar, and desktop icons
 */

import { useState } from "react";
import { MacOSSequoiaLogin } from "@/components/macos/macos-sequoia-login";
import { MacOSSequoiaLoading } from "@/components/macos/macos-sequoia-loading";
import { MacOSSequoiaDesktop } from "@/components/macos/macos-sequoia-desktop";

type AppState = 'login' | 'loading' | 'desktop';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('login');

  const handleLogin = () => {
    setAppState('loading');
  };

  const handleLoadingComplete = () => {
    setAppState('desktop');
  };

  return (
    <main className="min-h-screen">
      {appState === 'login' && (
        <MacOSSequoiaLogin onLogin={handleLogin} />
      )}
      {appState === 'loading' && (
        <MacOSSequoiaLoading onLoadingComplete={handleLoadingComplete} />
      )}
      {appState === 'desktop' && (
        <MacOSSequoiaDesktop />
      )}
    </main>
  );
}