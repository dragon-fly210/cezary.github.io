/**
 * Enhanced About Section Component
 * 
 * Sophisticated presentation of professional background with animated statistics,
 * enhanced visual design, and compelling storytelling about expertise and achievements.
 */

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Users, Award, Zap, Target, Globe, Lightbulb, Rocket } from "lucide-react";

export function AboutSection() {
  const stats = [
    {
      icon: Code,
      value: "10+",
      label: "Years Experience",
      description: "Building enterprise applications",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Users,
      value: "50+",
      label: "Projects Delivered",
      description: "Across multiple industries",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Award,
      value: "4",
      label: "Companies",
      description: "From startups to enterprises",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Zap,
      value: "15+",
      label: "Technologies",
      description: "Mastered and applied",
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const highlights = [
    {
      icon: Target,
      title: "Enterprise Solutions",
      description: "Specialized in building scalable systems that handle millions of users and transactions"
    },
    {
      icon: Globe,
      title: "Global Experience",
      description: "Worked with international teams across Netherlands, UK, Poland, and Singapore"
    },
    {
      icon: Lightbulb,
      title: "Innovation Leader",
      description: "Led digital transformation initiatives and modern architecture implementations"
    },
    {
      icon: Rocket,
      title: "Performance Focused",
      description: "Consistently delivered solutions that improved efficiency by 20-60%"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-white to-slate-50/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full -translate-y-48 translate-x-48 opacity-60" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full translate-y-48 -translate-x-48 opacity-60" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced section header */}
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-6 px-6 py-3 text-base font-medium bg-blue-100 text-blue-700 border-blue-200">
              💼 About Me
            </Badge>
            <h2 className="mb-8 text-gradient leading-tight">
              Passionate About Building Exceptional Software
            </h2>
            <p className="text-xl max-w-4xl mx-auto text-slate-600 leading-relaxed">
              Strong track record of leading high-performance teams and delivering 
              enterprise-grade solutions in fast-paced, international environments.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Enhanced main content */}
            <div className="space-y-8">
              <div className="glass-effect rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-6 text-slate-800 flex items-center gap-3">
                  <Code className="w-6 h-6 text-blue-600" />
                  Professional Journey
                </h3>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    With over a decade of experience in software development, I specialize in 
                    building scalable, secure web applications using modern technologies like
                    <span className="font-semibold text-blue-600"> React</span>, 
                    <span className="font-semibold text-green-600"> Node.js</span>, and 
                    <span className="font-semibold text-purple-600"> Python</span>.
                  </p>
                  <p>
                    I've had the privilege of working with diverse teams across multiple industries, 
                    from healthcare systems requiring HIPAA compliance to high-traffic e-commerce 
                    platforms processing millions of transactions daily.
                  </p>
                  <p>
                    Passionate about clean code, delivering high-performance systems, and mentoring 
                    engineers in agile, cross-functional teams. Proven ability to ship enterprise-grade 
                    solutions that drive measurable business impact.
                  </p>
                </div>
              </div>
              
              {/* Enhanced key strengths */}
              <div className="glass-effect rounded-2xl p-8">
                <h4 className="text-xl font-semibold mb-6 text-slate-800 flex items-center gap-3">
                  <Zap className="w-5 h-5 text-orange-600" />
                  Core Strengths
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "Full-Stack Development",
                    "Team Leadership", 
                    "DevOps & CI/CD",
                    "Security Best Practices",
                    "Performance Optimization",
                    "Agile Methodologies"
                  ].map((strength, index) => (
                    <div key={strength} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-blue-50 transition-colors">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <span className="text-sm font-medium text-slate-700">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Enhanced statistics */}
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <Card key={index} className="project-card-hover text-center p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                      <CardContent className="p-0">
                        <div className={`w-16 h-16 ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-8 h-8" />
                        </div>
                        <div className="text-4xl font-bold text-slate-800 mb-2">
                          {stat.value}
                        </div>
                        <div className="font-semibold text-slate-700 mb-2">
                          {stat.label}
                        </div>
                        <div className="text-sm text-slate-500">
                          {stat.description}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              
              {/* Professional highlights */}
              <div className="glass-effect rounded-2xl p-8">
                <h4 className="text-xl font-semibold mb-6 text-slate-800 flex items-center gap-3">
                  <Award className="w-5 h-5 text-purple-600" />
                  Professional Highlights
                </h4>
                <div className="space-y-4">
                  {highlights.map((highlight, index) => {
                    const Icon = highlight.icon;
                    return (
                      <div key={index} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors">
                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className="font-semibold text-slate-800 mb-1">{highlight.title}</h5>
                          <p className="text-sm text-slate-600 leading-relaxed">{highlight.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          
          {/* Industry experience showcase */}
          <div className="glass-effect rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-semibold mb-6 text-slate-800">
              Industry Expertise
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { name: "Fintech", icon: "💳", description: "Payment processing & financial systems" },
                { name: "Healthcare", icon: "🏥", description: "HIPAA-compliant patient management" },
                { name: "Cybersecurity", icon: "🛡️", description: "Threat analysis & incident response" },
                { name: "E-commerce", icon: "🛒", description: "High-traffic retail platforms" }
              ].map((industry, index) => (
                <div key={index} className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-3">{industry.icon}</div>
                  <h4 className="font-semibold text-slate-800 mb-2">{industry.name}</h4>
                  <p className="text-sm text-slate-600">{industry.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}