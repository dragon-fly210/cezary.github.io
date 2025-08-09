/**
 * Enhanced Hero Section Component
 * 
 * Modern, visually striking landing section with sophisticated animations and design.
 * Features floating elements, gradient backgrounds, and professional presentation.
 */

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, MapPin, Linkedin, Download, Code, Zap, Users, Award } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-dots-pattern opacity-30" />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full floating-animation" style={{ animationDelay: '0s' }} />
      <div className="absolute top-40 right-20 w-16 h-16 bg-purple-500/10 rounded-lg floating-animation" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-green-500/10 rounded-full floating-animation" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-20 right-40 w-24 h-24 bg-orange-500/10 rounded-lg floating-animation" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Professional badge with glow effect */}
          <Badge variant="secondary" className="mb-8 px-6 py-3 text-base font-medium pulse-glow border-blue-200 bg-blue-50/80">
            🚀 Senior Software Engineer
          </Badge>
          
          {/* Enhanced main heading */}
          <h1 className="mb-8 text-gradient leading-tight">
            Cezary Patryk Powala
          </h1>
          
          {/* Enhanced subtitle with better typography */}
          <p className="text-2xl mb-12 max-w-4xl mx-auto text-slate-700 leading-relaxed">
            Seasoned Senior Software Engineer with over 
            <span className="font-bold text-blue-600"> 10 years</span> of hands-on experience 
            building scalable, secure, and user-focused web applications across 
            <span className="font-semibold text-blue-600"> Fintech</span>, 
            <span className="font-semibold text-green-600"> Healthcare</span>, 
            <span className="font-semibold text-red-600"> Cybersecurity</span>, and 
            <span className="font-semibold text-purple-600"> E-commerce</span> industries.
          </p>
          
          {/* Enhanced expertise showcase with icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            {[
              { icon: Code, label: "Full-Stack Development", color: "bg-blue-100 text-blue-600" },
              { icon: Zap, label: "DevOps & Cloud", color: "bg-green-100 text-green-600" },
              { icon: Users, label: "Team Leadership", color: "bg-purple-100 text-purple-600" },
              { icon: Award, label: "Enterprise Architecture", color: "bg-orange-100 text-orange-600" }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="glass-effect rounded-xl p-4 hover:scale-105 transition-transform duration-300">
                  <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">{item.label}</p>
                </div>
              );
            })}
          </div>
          
          {/* Enhanced tech stack tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              "React & Next.js",
              "Node.js & Python", 
              "TypeScript",
              "AWS & Azure",
              "Docker & Kubernetes",
              "PostgreSQL & MongoDB"
            ].map((skill) => (
              <Badge key={skill} variant="outline" className="px-4 py-2 text-sm hover:bg-blue-50 hover:border-blue-300 transition-colors">
                {skill}
              </Badge>
            ))}
          </div>
          
          {/* Enhanced contact information */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-12 text-slate-600">
            <div className="flex items-center gap-3 glass-effect px-4 py-2 rounded-lg">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="font-medium">ch.bar0210@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 glass-effect px-4 py-2 rounded-lg">
              <MapPin className="w-5 h-5 text-green-600" />
              <span className="font-medium">Warsaw, Poland</span>
            </div>
            <div className="flex items-center gap-3 glass-effect px-4 py-2 rounded-lg">
              <Linkedin className="w-5 h-5 text-blue-600" />
              <span className="font-medium">cezary-powala</span>
            </div>
          </div>
          
          {/* Enhanced action buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <Mail className="w-5 h-5 mr-3" />
              Get In Touch
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-slate-300 hover:border-blue-300 hover:bg-blue-50 px-8 py-4 text-lg font-medium rounded-xl transition-all duration-300">
              <Download className="w-5 h-5 mr-3" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
      
      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-sm text-slate-500 font-medium">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-slate-500 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}