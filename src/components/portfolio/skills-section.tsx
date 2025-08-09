/**
 * Skills Section Component
 * 
 * Interactive showcase of Cezary's technical expertise organized by categories.
 * Features hover effects and visual indicators for skill proficiency levels.
 * Displays comprehensive tech stack including frontend, backend, database, and DevOps tools.
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Code, 
  Server, 
  Database, 
  Cloud, 
  Shield, 
  Wrench,
  Smartphone,
  Globe
} from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Development",
      color: "bg-blue-100 text-blue-600",
      skills: [
        { name: "React & Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Vue.js & Angular", level: 85 },
        { name: "TailwindCSS", level: 90 },
        { name: "JavaScript (ES6+)", level: 95 }
      ]
    },
    {
      icon: Server,
      title: "Backend Development",
      color: "bg-green-100 text-green-600",
      skills: [
        { name: "Node.js", level: 95 },
        { name: "Python (Django/Flask)", level: 90 },
        { name: "C# (.NET Core)", level: 85 },
        { name: "Go", level: 80 },
        { name: "Java (Spring Boot)", level: 85 }
      ]
    },
    {
      icon: Database,
      title: "Database & Storage",
      color: "bg-purple-100 text-purple-600",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "Redis", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "ClickHouse", level: 75 }
      ]
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      color: "bg-orange-100 text-orange-600",
      skills: [
        { name: "AWS", level: 90 },
        { name: "Docker & Kubernetes", level: 85 },
        { name: "CI/CD (GitHub Actions)", level: 90 },
        { name: "Azure", level: 80 },
        { name: "Terraform", level: 75 }
      ]
    },
    {
      icon: Shield,
      title: "Security & Auth",
      color: "bg-red-100 text-red-600",
      skills: [
        { name: "OAuth2 & JWT", level: 90 },
        { name: "OWASP Practices", level: 85 },
        { name: "Encryption", level: 80 },
        { name: "Security Auditing", level: 85 }
      ]
    },
    {
      icon: Wrench,
      title: "Tools & Workflow",
      color: "bg-slate-100 text-slate-600",
      skills: [
        { name: "Git & GitHub", level: 95 },
        { name: "Jira & Agile", level: 90 },
        { name: "Prometheus & Grafana", level: 80 },
        { name: "New Relic & Sentry", level: 85 }
      ]
    }
  ];

  const technologies = [
    "React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", 
    "AWS", "Docker", "Kubernetes", "Redis", "MongoDB", "GraphQL", 
    "REST APIs", "Microservices", "CI/CD", "TailwindCSS", "Vue.js", 
    "Angular", "C#", ".NET Core", "Go", "Java", "Spring Boot", "OAuth2", 
    "JWT", "OWASP", "Terraform", "Azure", "GitHub Actions", "Prometheus"
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Technical Skills
            </Badge>
            <h2 className="mb-6 text-gradient">
              Comprehensive Technology Expertise
            </h2>
            <p className="lead max-w-3xl mx-auto">
              Proven track record with modern technologies across the full development lifecycle,
              from frontend frameworks to cloud infrastructure.
            </p>
          </div>
          
          {/* Skills grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${category.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-slate-700">
                            {skill.name}
                          </span>
                          <span className="text-xs text-slate-500">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          {/* Technology tags */}
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-6 text-slate-800">
              Technologies & Frameworks
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {technologies.map((tech) => (
                <Badge 
                  key={tech} 
                  variant="outline" 
                  className="px-3 py-1 hover:bg-blue-50 hover:border-blue-200 transition-colors"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}