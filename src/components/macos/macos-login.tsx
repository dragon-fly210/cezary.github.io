/**
 * macOS Login Screen Component
 * 
 * Authentic macOS login interface with user profile, password input,
 * and smooth animations. Features the classic macOS design with
 * blurred background and centered login form.
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, EyeOff, ArrowRight, Apple } from "lucide-react";

interface MacOSLoginProps {
  onLogin: () => void;
}

export function MacOSLogin({ onLogin }: MacOSLoginProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    onLogin();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && password.length > 0) {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Apple-style Dynamic Wallpaper */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
        {/* Apple logo pattern background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 transform rotate-12">
            <Apple className="w-full h-full text-white" />
          </div>
          <div className="absolute top-3/4 right-1/4 w-24 h-24 transform -rotate-12">
            <Apple className="w-full h-full text-white" />
          </div>
          <div className="absolute bottom-1/4 left-1/3 w-20 h-20 transform rotate-45">
            <Apple className="w-full h-full text-white" />
          </div>
        </div>
        
        {/* Dynamic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20" />
        
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Login Container */}
      <div className="relative z-10 w-full max-w-sm mx-auto px-6">
        {/* Enhanced macOS Login Card */}
        <div className="bg-white/5 backdrop-blur-3xl rounded-2xl p-8 shadow-2xl border border-white/10 ring-1 ring-white/5">
          {/* User Avatar */}
          <div className="text-center mb-8">
            <div className="relative">
              <Avatar className="w-28 h-28 mx-auto mb-4 ring-2 ring-white/20 shadow-xl">
                <AvatarImage src="/api/placeholder/112/112" alt="Cezary Powala" />
                <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-inner">
                  CP
                </AvatarFallback>
              </Avatar>
              {/* Status indicator */}
              <div className="absolute bottom-4 right-1/2 translate-x-6 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2 tracking-tight">
              Cezary Patryk Powala
            </h2>
            <p className="text-white/60 text-sm font-medium">
              Senior Software Engineer
            </p>
          </div>

          {/* Password Input */}
          <div className="space-y-6">
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:bg-white/10 focus:border-white/20 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 text-center text-lg"
                disabled={isLoading}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors p-1"
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              disabled={password.length === 0 || isLoading}
              className="w-full py-4 bg-blue-600/80 hover:bg-blue-600 text-white border-0 rounded-lg transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed font-medium text-lg shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing in...</span>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </Button>
          </div>

          {/* Additional Options */}
          <div className="mt-6 space-y-4">
            <div className="text-center">
              <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                Forgot your password?
              </button>
            </div>
            
            {/* Hint */}
            <div className="text-center">
              <p className="text-white/40 text-xs">
                💡 Demo mode: Any password will work
              </p>
            </div>
          </div>
        </div>

        {/* macOS Style Footer */}
        <div className="text-center mt-6">
          <p className="text-white/30 text-sm font-medium">
            macOS Portfolio Experience
          </p>
        </div>
      </div>
    </div>
  );
}