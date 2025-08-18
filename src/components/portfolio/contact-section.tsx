/**
 * Contact Section Component
 * 
 * Professional contact section with multiple ways to connect.
 * Features contact information, social links, and a call-to-action for collaboration.
 * Includes professional background pattern and clean layout.
 */

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  MapPin, 
  Linkedin, 
  Github, 
  Calendar,
  MessageCircle,
  Download,
  ExternalLink
} from "lucide-react";

export function ContactSection() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "ch.bar0210@gmail.com",
      description: "Best for detailed discussions",
      action: "Send Email",
      href: "mailto:ch.bar0210@gmail.com",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "cezary-powala",
      description: "Professional networking",
      action: "Connect",
      href: "https://www.linkedin.com/in/cezary-p-powala-48a42a37b/",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Warsaw, Poland",
      description: "Central European Time (CET)",
      action: "View Map",
      href: "#",
      color: "bg-green-100 text-green-600"
    }
  ];

  const availability = [
    "Full-time senior engineering roles",
    "Technical leadership positions",
    "Consulting and architecture projects",
    "Mentoring and code review"
  ];

  return (
    <section id="contact" className="py-12 md:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full -translate-y-48 translate-x-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-50 rounded-full translate-y-48 -translate-x-48" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12 md:mb-16">
            <Badge variant="secondary" className="mb-4 text-sm md:text-base">
              Let's Connect
            </Badge>
            <h2 className="mb-4 md:mb-6 text-gradient text-2xl md:text-3xl lg:text-4xl">
              Ready to Build Something Amazing?
            </h2>
            <p className="lead max-w-2xl mx-auto text-base md:text-lg lg:text-xl px-4">
              I'm always interested in discussing new opportunities, challenging projects, 
              and innovative solutions. Let's explore how we can work together.
            </p>
          </div>
          
          <div className="grid xl:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Contact methods */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 text-slate-800">
                  Get In Touch
                </h3>
                <div className="space-y-4">
                  {contactMethods.map((method, index) => {
                    const Icon = method.icon;
                    return (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4 md:p-6">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${method.color} flex-shrink-0`}>
                              <Icon className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-slate-800 mb-1">
                                {method.title}
                              </h4>
                              <p className="text-slate-600 font-medium break-words">
                                {method.value}
                              </p>
                              <p className="text-sm text-slate-500 mt-1">
                                {method.description}
                              </p>
                            </div>
                            <div className="w-full sm:w-auto flex-shrink-0">
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="hover:bg-blue-50 w-full sm:w-auto"
                                asChild
                              >
                                <a href={method.href} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  <span className="truncate">{method.action}</span>
                                </a>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
              
              {/* Quick actions */}
              <div className="flex flex-col gap-3 md:gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button size="lg" variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
              </div>
            </div>
            
            {/* Availability and preferences */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 text-slate-800">
                  Current Availability
                </h3>
                <Card className="bg-gradient-to-br from-blue-50 to-slate-50 border-blue-100">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse flex-shrink-0" />
                      <span className="font-semibold text-slate-800 text-sm md:text-base">
                        Available for new opportunities
                      </span>
                    </div>
                    <p className="text-slate-600 mb-4 text-sm md:text-base">
                      I'm currently open to discussing:
                    </p>
                    <ul className="space-y-2">
                      {availability.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm text-slate-600 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
              
              {/* Response time */}
              <Card>
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <h4 className="font-semibold text-slate-800 text-sm md:text-base">
                      Response Time
                    </h4>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    I typically respond to emails within 24 hours during business days. 
                    For urgent matters, LinkedIn messages often get faster responses.
                  </p>
                </CardContent>
              </Card>
              
              {/* Time zone */}
              <Card>
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <h4 className="font-semibold text-slate-800 text-sm md:text-base">
                      Time Zone
                    </h4>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Based in Warsaw, Poland (CET/CEST). Available for meetings 
                    between 9 AM - 6 PM CET, with flexibility for international collaboration.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}