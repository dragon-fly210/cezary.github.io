/**
 * Experience Section Component
 * 
 * Professional timeline showcasing Cezary's career progression and key achievements.
 * Features a clean timeline design with company details, roles, and major accomplishments.
 * Highlights progression from developer to senior engineering roles.
 */

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building, TrendingUp } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      company: "Coral Team",
      role: "Senior Software Engineer",
      type: "Remote",
      period: "09/2022 - 06/2025",
      location: "Netherlands",
      current: true,
      achievements: [
        "Led end-to-end development of a high-performance payment dashboard using React, Next.js, and Node.js, designed for enterprise-level customers",
        "Built and maintained microservices using Node.js and .NET Core, processing real-time payment data and financial reporting at scale",
        "Developed secure onboarding and KYC flows with OAuth2, JWT, and 3rd-party identity verification APIs",
        "Introduced infrastructure-as-code practices using Terraform and containerized services using Docker and Kubernetes on AWS",
        "Spearheaded improvements in CI/CD pipelines using GitHub Actions and CodePipeline, cutting build and deploy time by 40%",
        "Mentored junior engineers and led architecture design reviews for new product features"
      ],
      technologies: ["React", "Next.js", "Node.js", ".NET Core", "TypeScript", "AWS", "Docker", "Kubernetes", "OAuth2", "Terraform"]
    },
    {
      company: "Lucidica",
      role: "Senior Full Stack Developer",
      type: "Remote",
      period: "03/2020 - 07/2022",
      location: "London, England",
      current: false,
      achievements: [
        "Built secure, HIPAA-compliant front-end features using Angular and TypeScript, enabling real-time access to critical resources for hospital staff",
        "Developed scalable backend services using C# (.NET Core) and Python (FastAPI) to manage user roles, permissions, and media content delivery",
        "Integrated single sign-on (SSO) for healthcare systems using OAuth2 and SAML, ensuring seamless authentication",
        "Collaborated with DevOps to containerize services using Docker and manage deployments on AWS using GitLab CI/CD pipelines",
        "Worked closely with clinical stakeholders and the product team to refine UX flows and support on-call teams with real-time feature updates"
      ],
      technologies: ["Angular", "TypeScript", "C#", ".NET Core", "Python", "FastAPI", "AWS", "Docker", "OAuth2", "SAML"]
    },
    {
      company: "AtlasApps",
      role: "Software Developer",
      type: "Onsite",
      period: "09/2018 - 02/2020",
      location: "Wroclaw, Poland",
      current: false,
      achievements: [
        "Created threat analysis dashboards using Vue.js, paired with backend services in Go and Python to support real-time monitoring and alerting",
        "Designed secure APIs to handle incident data, automate response flows, and integrate with external security tools",
        "Implemented robust authentication flows using JWT and OAuth2, aligning with enterprise compliance standards",
        "Worked alongside DevOps engineers to containerize applications with Docker and deploy them efficiently using Kubernetes on Azure",
        "Set up observability tools like Prometheus, Grafana, and the ELK Stack, improving incident visibility and reducing MTTR",
        "Conducted regular code reviews focused on strengthening the security and stability of backend services"
      ],
      technologies: ["Vue.js", "Go", "Python", "JWT", "OAuth2", "Docker", "Kubernetes", "Azure", "Prometheus", "Grafana"]
    },
    {
      company: "Leo Technosoft",
      role: "Full Stack Developer",
      type: "Onsite",
      period: "10/2015 - 08/2017",
      location: "Singapore",
      current: false,
      achievements: [
        "Delivered key features for high-traffic e-commerce sites, including product catalog browsing, live search, and personalized product suggestions using React, Next.js, and Java (Spring Boot)",
        "Built backend APIs to support dynamic pricing, order fulfillment, and inventory management at scale",
        "Partnered with designers to develop responsive user interfaces using TailwindCSS and optimized state management with React Query",
        "Led the implementation of logging and performance tools using New Relic and Sentry to monitor and debug production issues",
        "Streamlined the release process by introducing Docker-based CI/CD pipelines via Jenkins, allowing frequent and stable deployments",
        "Worked closely with product managers, SEO specialists, and data analysts to improve page performance and increase conversions by over 20%"
      ],
      technologies: ["React", "Next.js", "Java", "Spring Boot", "TailwindCSS", "React Query", "Docker", "Jenkins", "New Relic"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Professional Experience
            </Badge>
            <h2 className="mb-6 text-gradient">
              Career Journey & Key Achievements
            </h2>
            <p className="lead max-w-3xl mx-auto">
              A decade of progressive growth from full-stack developer to senior engineering roles,
              delivering impactful solutions across diverse industries.
            </p>
          </div>
          
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block" />
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg hidden md:block" />
                  
                  <Card className="md:ml-16 hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-4">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Building className="w-5 h-5 text-blue-600" />
                            <h3 className="text-xl font-semibold text-slate-800">
                              {exp.company}
                            </h3>
                            {exp.current && (
                              <Badge className="bg-green-100 text-green-700 border-green-200">
                                Current
                              </Badge>
                            )}
                          </div>
                          <p className="text-lg font-medium text-blue-600 mb-2">
                            {exp.role}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{exp.period}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{exp.location}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {exp.type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      {/* Achievements */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                              <span className="text-slate-600 text-sm leading-relaxed">
                                {achievement}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Technologies */}
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-3">
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}