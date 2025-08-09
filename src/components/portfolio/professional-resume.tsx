/**
 * Professional Resume Component
 * 
 * Comprehensive, modern resume showcasing Cezary's professional experience,
 * technical skills, and achievements in a clean, printable format.
 * Features ATS-friendly design with proper typography and spacing.
 */

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Mail, 
  MapPin, 
  Linkedin, 
  Phone,
  Download,
  ExternalLink,
  Calendar,
  Building,
  Award,
  Code,
  Users,
  TrendingUp
} from "lucide-react";

export function ProfessionalResume() {
  const contactInfo = {
    name: "Cezary Patryk Powala",
    title: "Senior Software Engineer",
    email: "ch.bar0210@gmail.com",
    location: "Warsaw, Poland",
    linkedin: "linkedin.com/in/cezary-powala",
    phone: "+48 XXX XXX XXX" // Replace with actual if desired
  };

  const experience = [
    {
      company: "Coral Team",
      role: "Senior Software Engineer",
      period: "September 2022 - Present",
      location: "Remote, Netherlands",
      achievements: [
        "Led end-to-end development of enterprise payment dashboard processing $10M+ monthly transactions",
        "Built microservices architecture using Node.js and .NET Core with 99.9% uptime",
        "Implemented secure OAuth2/JWT authentication and KYC flows for financial compliance",
        "Reduced deployment time by 40% through CI/CD pipeline optimization with GitHub Actions",
        "Mentored junior engineers and led architecture design reviews for new features"
      ],
      technologies: ["React", "Next.js", "Node.js", ".NET Core", "TypeScript", "AWS", "Docker", "Kubernetes"]
    },
    {
      company: "Lucidica",
      role: "Senior Full Stack Developer",
      period: "March 2020 - July 2022",
      location: "Remote, London, England",
      achievements: [
        "Developed HIPAA-compliant healthcare platform serving 10,000+ healthcare workers",
        "Built scalable backend services using C# (.NET Core) and Python (FastAPI)",
        "Integrated SSO authentication using OAuth2 and SAML for healthcare systems",
        "Improved clinical workflow efficiency by 35% through real-time data synchronization",
        "Collaborated with DevOps team on AWS containerization and GitLab CI/CD pipelines"
      ],
      technologies: ["Angular", "TypeScript", "C#", ".NET Core", "Python", "FastAPI", "AWS", "Docker"]
    },
    {
      company: "AtlasApps",
      role: "Software Developer",
      period: "September 2018 - February 2020",
      location: "Wroclaw, Poland",
      achievements: [
        "Created real-time threat analysis dashboards using Vue.js with Go and Python backends",
        "Reduced Mean Time to Resolution (MTTR) by 60% through observability tool implementation",
        "Designed secure APIs with JWT/OAuth2 authentication for enterprise compliance",
        "Implemented containerized applications with Docker and Kubernetes on Azure",
        "Set up monitoring with Prometheus, Grafana, and ELK Stack for incident visibility"
      ],
      technologies: ["Vue.js", "Go", "Python", "Docker", "Kubernetes", "Azure", "Prometheus", "Grafana"]
    },
    {
      company: "Leo Technosoft",
      role: "Full Stack Developer",
      period: "October 2015 - August 2017",
      location: "Singapore",
      achievements: [
        "Delivered high-traffic e-commerce platform features serving 1M+ daily active users",
        "Built scalable APIs supporting dynamic pricing and inventory management",
        "Increased conversion rates by 20% through performance optimization and UX improvements",
        "Implemented Docker-based CI/CD pipelines via Jenkins for stable deployments",
        "Generated $50M+ annual revenue through optimized e-commerce platform development"
      ],
      technologies: ["React", "Next.js", "Java", "Spring Boot", "TailwindCSS", "Docker", "Jenkins"]
    }
  ];

  const skills = {
    "Frontend": ["React", "Next.js", "TypeScript", "Vue.js", "Angular", "TailwindCSS", "JavaScript (ES6+)"],
    "Backend": ["Node.js", "Python", "C# (.NET Core)", "Go", "Java (Spring Boot)", "REST APIs", "GraphQL"],
    "Database": ["PostgreSQL", "MongoDB", "Redis", "MySQL", "ClickHouse"],
    "Cloud & DevOps": ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD", "Terraform", "GitHub Actions"],
    "Security": ["OAuth2", "JWT", "SAML", "OWASP", "Encryption", "Security Auditing"]
  };

  const education = {
    degree: "Bachelor of Science in Computer Science",
    institution: "Technical University",
    year: "2015",
    location: "Poland"
  };

  const certifications = [
    "AWS Certified Solutions Architect",
    "Microsoft Azure Fundamentals",
    "Certified Kubernetes Administrator (CKA)"
  ];

  const languages = [
    { language: "English", level: "Fluent" },
    { language: "Polish", level: "Native" },
    { language: "German", level: "Conversational" }
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white text-gray-900 print:p-4">
      {/* Header */}
      <div className="text-center mb-8 border-b border-gray-200 pb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {contactInfo.name}
        </h1>
        <h2 className="text-2xl text-blue-600 font-semibold mb-4">
          {contactInfo.title}
        </h2>
        
        {/* Contact Information */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>{contactInfo.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{contactInfo.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Linkedin className="w-4 h-4" />
            <span>{contactInfo.linkedin}</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-6 print:hidden">
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
          <Button size="sm" variant="outline">
            <ExternalLink className="w-4 h-4 mr-2" />
            View Online
          </Button>
        </div>
      </div>

      {/* Professional Summary */}
      <section className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-blue-600" />
          Professional Summary
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Seasoned Senior Software Engineer with over 10 years of hands-on experience building 
          scalable, secure, and user-focused web applications across Fintech, Healthcare, 
          Cybersecurity, and E-commerce industries. Proven track record of leading high-performance 
          teams, delivering enterprise-grade solutions, and driving measurable business impact through 
          innovative technology implementations.
        </p>
      </section>

      {/* Experience */}
      <section className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Building className="w-5 h-5 text-blue-600" />
          Professional Experience
        </h3>
        
        <div className="space-y-6">
          {experience.map((job, index) => (
            <div key={index} className="border-l-2 border-blue-200 pl-6 relative">
              <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full" />
              
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-900">
                  {job.role}
                </h4>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-2">
                  <span className="font-medium text-blue-600">{job.company}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {job.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </span>
                </div>
                
                <ul className="space-y-1 mb-4">
                  {job.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Code className="w-5 h-5 text-blue-600" />
          Technical Skills
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, skillList]) => (
            <div key={category}>
              <h4 className="font-semibold text-gray-900 mb-3">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {skillList.map((skill) => (
                  <Badge key={skill} variant="outline" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Education */}
        <section>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Education
          </h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-900">{education.degree}</h4>
            <p className="text-gray-600">{education.institution}</p>
            <p className="text-sm text-gray-500">{education.year} • {education.location}</p>
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            Certifications
          </h3>
          <div className="space-y-2">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                {cert}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Languages */}
      <section className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          Languages
        </h3>
        <div className="flex flex-wrap gap-4">
          {languages.map((lang, index) => (
            <div key={index} className="bg-gray-50 px-4 py-2 rounded-lg">
              <span className="font-medium text-gray-900">{lang.language}</span>
              <span className="text-sm text-gray-600 ml-2">({lang.level})</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 border-t border-gray-200 pt-6">
        <p>Available for full-time senior engineering roles, technical leadership positions, and consulting projects.</p>
        <p className="mt-2">References available upon request.</p>
      </div>
    </div>
  );
}