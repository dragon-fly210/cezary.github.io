/**
 * Enhanced Projects Section Component
 * 
 * Sophisticated showcase of key projects with generated project images,
 * enhanced animations, and modern card designs. Features project mockups
 * and detailed technical achievements.
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  Shield, 
  CreditCard, 
  Activity, 
  ShoppingCart,
  Database,
  Cloud,
  Lock,
  TrendingUp,
  Users,
  Zap,
  Code
} from "lucide-react";

export function ProjectsSection() {
  const projects = [
    {
      icon: CreditCard,
      title: "Enterprise Payment Dashboard",
      category: "Fintech",
      description: "High-performance payment processing platform for enterprise customers with real-time financial reporting and analytics.",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjRjhGQUZDIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSIyMDAiIHJ4PSIxMiIgZmlsbD0iIzM3NzNEQyIvPgo8cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIzMjAiIGhlaWdodD0iNDAiIHJ4PSI4IiBmaWxsPSIjNEY4NEZGIi8+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZmlsbD0iI0ZGRkZGRiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCI+UGF5bWVudCBEYXNoYm9hcmQ8L3RleHQ+CjxyZWN0IHg9IjQwIiB5PSIxMDAiIHdpZHRoPSIxNDAiIGhlaWdodD0iODAiIHJ4PSI4IiBmaWxsPSIjRkZGRkZGIi8+CjxyZWN0IHg9IjIyMCIgeT0iMTAwIiB3aWR0aD0iMTQwIiBoZWlnaHQ9IjgwIiByeD0iOCIgZmlsbD0iI0ZGRkZGRiIvPgo8dGV4dCB4PSI1MCIgeT0iMTI1IiBmaWxsPSIjMzc3M0RDIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiPiRNb250aGx5IFJldmVudWU8L3RleHQ+Cjx0ZXh0IHg9IjUwIiB5PSIxNTAiIGZpbGw9IiMxRTI5M0IiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZm9udC13ZWlnaHQ9ImJvbGQiPiQxMC4yTTwvdGV4dD4KPHN2ZyB4PSIyMzAiIHk9IjExMCIgd2lkdGg9IjEyMCIgaGVpZ2h0PSI2MCI+CjxwYXRoIGQ9Ik0wIDUwIEwzMCA0MCBMNTM0MzBMOTAgMjBMMTIwIDEwIiBzdHJva2U9IiMzNzczREMiIHN0cm9rZS13aWR0aD0iMyIgZmlsbD0ibm9uZSIvPgo8L3N2Zz4KPC9zdmc+",
      achievements: [
        "Processes $10M+ in transactions monthly",
        "99.9% uptime with sub-100ms response times",
        "Reduced deployment time by 40% with CI/CD",
        "Enterprise-grade security with OAuth2/JWT"
      ],
      technologies: ["React", "Next.js", "Node.js", ".NET Core", "PostgreSQL", "AWS", "Docker", "Kubernetes"],
      impact: "Enabled seamless payment processing for 500+ enterprise clients",
      color: "bg-blue-100 text-blue-600",
      metrics: [
        { label: "Transaction Volume", value: "$10M+", icon: TrendingUp },
        { label: "Uptime", value: "99.9%", icon: Zap },
        { label: "Clients", value: "500+", icon: Users }
      ]
    },
    {
      icon: Activity,
      title: "HIPAA-Compliant Healthcare Platform",
      category: "Healthcare",
      description: "Secure healthcare management system with real-time patient data access and clinical workflow optimization.",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjRjBGREY0Ii8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSIyMDAiIHJ4PSIxMiIgZmlsbD0iIzEwQjk4MSIvPgo8cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIzMjAiIGhlaWdodD0iNDAiIHJ4PSI4IiBmaWxsPSIjMDVEOUU4Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZmlsbD0iI0ZGRkZGRiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCI+SGVhbHRoY2FyZSBQbGF0Zm9ybTwvdGV4dD4KPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTQwIiByPSIzMCIgZmlsbD0iI0ZGRkZGRiIvPgo8cGF0aCBkPSJNODUgMTQwIEwxMDAgMTU1IEwxMTUgMTMwIiBzdHJva2U9IiMxMEI5ODEiIHN0cm9rZS13aWR0aD0iNCIgZmlsbD0ibm9uZSIvPgo8cmVjdCB4PSIxNTAiIHk9IjExMCIgd2lkdGg9IjIwMCIgaGVpZ2h0PSI2MCIgcng9IjgiIGZpbGw9IiNGRkZGRkYiLz4KPHN2ZyB4PSIxNjAiIHk9IjEyMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSI0MCI+CjxyZWN0IHdpZHRoPSIxODAiIGhlaWdodD0iOCIgZmlsbD0iIzEwQjk4MSIvPgo8cmVjdCB5PSIxNiIgd2lkdGg9IjE0MCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDVEOUU4Ii8+CjxyZWN0IHk9IjMyIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjgiIGZpbGw9IiMxMEI5ODEiLz4KPC9zdmc+Cjwvc3ZnPg==",
      achievements: [
        "HIPAA-compliant architecture and data handling",
        "SSO integration for 10,000+ healthcare workers",
        "Real-time patient data synchronization",
        "Mobile-responsive design for clinical staff"
      ],
      technologies: ["Angular", "TypeScript", "C#", "Python", "FastAPI", "AWS", "OAuth2", "SAML"],
      impact: "Improved clinical workflow efficiency by 35% across multiple hospitals",
      color: "bg-green-100 text-green-600",
      metrics: [
        { label: "Healthcare Workers", value: "10K+", icon: Users },
        { label: "Efficiency Gain", value: "35%", icon: TrendingUp },
        { label: "Compliance", value: "HIPAA", icon: Shield }
      ]
    },
    {
      icon: Shield,
      title: "Cybersecurity Threat Analysis Platform",
      category: "Cybersecurity",
      description: "Real-time threat monitoring and incident response system with automated alerting and comprehensive analytics.",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjRkVGMkYyIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSIyMDAiIHJ4PSIxMiIgZmlsbD0iI0RDMjYyNiIvPgo8cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIzMjAiIGhlaWdodD0iNDAiIHJ4PSI4IiBmaWxsPSIjRUY0NDQ0Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZmlsbD0iI0ZGRkZGRiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCI+U2VjdXJpdHkgRGFzaGJvYXJkPC90ZXh0Pgo8Y2lyY2xlIGN4PSI4MCIgY3k9IjEzMCIgcj0iMjAiIGZpbGw9IiNGRkZGRkYiLz4KPHN2ZyB4PSI3MCIgeT0iMTIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiPgo8cGF0aCBkPSJNMTAgNSBMMTUgMTAgTDUgMTAiIGZpbGw9IiNEQzI2MjYiLz4KPC9zdmc+CjxyZWN0IHg9IjEyMCIgeT0iMTEwIiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iI0ZGRkZGRiIvPgo8dGV4dCB4PSIxMzAiIHk9IjEzNSIgZmlsbD0iI0RDMjYyNiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCI+Q3JpdGljYWwgVGhyZWF0IERldGVjdGVkPC90ZXh0Pgo8cmVjdCB4PSI0MCIgeT0iMTcwIiB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMwIiByeD0iOCIgZmlsbD0iI0ZGRkZGRiIvPgo8c3ZnIHg9IjUwIiB5PSIxNzUiIHdpZHRoPSIzMDAiIGhlaWdodD0iMjAiPgo8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQiIGZpbGw9IiNGM0Y0RjYiLz4KPHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSI0IiBmaWxsPSIjRUY0NDQ0Ii8+CjxyZWN0IHk9IjgiIHdpZHRoPSIzMDAiIGhlaWdodD0iNCIgZmlsbD0iI0YzRjRGNiIvPgo8cmVjdCB5PSI4IiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjQiIGZpbGw9IiNGNTk5MjgiLz4KPHJlY3QgeT0iMTYiIHdpZHRoPSIzMDAiIGhlaWdodD0iNCIgZmlsbD0iI0YzRjRGNiIvPgo8cmVjdCB5PSIxNiIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI0IiBmaWxsPSIjMTBCOTgxIi8+Cjwvc3ZnPgo8L3N2Zz4=",
      achievements: [
        "Real-time threat detection and alerting",
        "Reduced MTTR by 60% with observability tools",
        "Automated incident response workflows",
        "Integration with external security tools"
      ],
      technologies: ["Vue.js", "Go", "Python", "Docker", "Kubernetes", "Prometheus", "Grafana", "ELK Stack"],
      impact: "Enhanced security posture for 200+ enterprise clients",
      color: "bg-red-100 text-red-600",
      metrics: [
        { label: "MTTR Reduction", value: "60%", icon: TrendingUp },
        { label: "Clients Protected", value: "200+", icon: Shield },
        { label: "Response Time", value: "<5min", icon: Zap }
      ]
    },
    {
      icon: ShoppingCart,
      title: "High-Traffic E-commerce Platform",
      category: "E-commerce",
      description: "Scalable e-commerce solution with advanced search, personalization, and inventory management capabilities.",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjRkFGNUZGIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSIyMDAiIHJ4PSIxMiIgZmlsbD0iIzkyNDBEQiIvPgo8cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIzMjAiIGhlaWdodD0iNDAiIHJ4PSI4IiBmaWxsPSIjQTg1NUY3Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZmlsbD0iI0ZGRkZGRiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCI+RS1jb21tZXJjZSBQbGF0Zm9ybTwvdGV4dD4KPHJlY3QgeD0iNDAiIHk9IjEwMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI4MCIgcng9IjgiIGZpbGw9IiNGRkZGRkYiLz4KPHJlY3QgeD0iMTYwIiB5PSIxMDAiIHdpZHRoPSIxMDAiIGhlaWdodD0iODAiIHJ4PSI4IiBmaWxsPSIjRkZGRkZGIi8+CjxyZWN0IHg9IjI4MCIgeT0iMTAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjgwIiByeD0iOCIgZmlsbD0iI0ZGRkZGRiIvPgo8cmVjdCB4PSI1MCIgeT0iMTEwIiB3aWR0aD0iODAiIGhlaWdodD0iNDAiIGZpbGw9IiNGM0Y0RjYiLz4KPHJlY3QgeD0iMTcwIiB5PSIxMTAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI0MCIgZmlsbD0iI0YzRjRGNiIvPgo8cmVjdCB4PSIyOTAiIHk9IjExMCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjUwIiB5PSIxNzAiIGZpbGw9IiM5MjQwREIiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiI+UHJvZHVjdCBBPC90ZXh0Pgo8dGV4dCB4PSIxNzAiIHk9IjE3MCIgZmlsbD0iIzkyNDBEQiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIj5Qcm9kdWN0IEI8L3RleHQ+Cjx0ZXh0IHg9IjI5MCIgeT0iMTcwIiBmaWxsPSIjOTI0MERCIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiPlByb2R1Y3QgQzwvdGV4dD4KPC9zdmc+",
      achievements: [
        "Handles 1M+ daily active users",
        "Increased conversion rates by 20%",
        "Advanced product search and recommendations",
        "Real-time inventory management"
      ],
      technologies: ["React", "Next.js", "Java", "Spring Boot", "Redis", "PostgreSQL", "Docker", "Jenkins"],
      impact: "Generated $50M+ in annual revenue with optimized user experience",
      color: "bg-purple-100 text-purple-600",
      metrics: [
        { label: "Daily Users", value: "1M+", icon: Users },
        { label: "Revenue", value: "$50M+", icon: TrendingUp },
        { label: "Conversion", value: "+20%", icon: Zap }
      ]
    },
    {
      icon: Database,
      title: "Microservices Architecture Migration",
      category: "Architecture",
      description: "Led migration from monolithic to microservices architecture, improving scalability and development velocity.",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjRkZGN0VEIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSIyMDAiIHJ4PSIxMiIgZmlsbD0iI0VBNTUwNyIvPgo8cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIzMjAiIGhlaWdodD0iNDAiIHJ4PSI4IiBmaWxsPSIjRjU5NTI4Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZmlsbD0iI0ZGRkZGRiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCI+TWljcm9zZXJ2aWNlcyBBcmNoaXRlY3R1cmU8L3RleHQ+CjxyZWN0IHg9IjQwIiB5PSIxMDAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgcng9IjQiIGZpbGw9IiNGRkZGRkYiLz4KPHJlY3QgeD0iMTIwIiB5PSIxMDAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgcng9IjQiIGZpbGw9IiNGRkZGRkYiLz4KPHJlY3QgeD0iMjAwIiB5PSIxMDAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgcng9IjQiIGZpbGw9IiNGRkZGRkYiLz4KPHJlY3QgeD0iMjgwIiB5PSIxMDAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgcng9IjQiIGZpbGw9IiNGRkZGRkYiLz4KPHJlY3QgeD0iNDAiIHk9IjE2MCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjQwIiByeD0iNCIgZmlsbD0iI0ZGRkZGRiIvPgo8cmVjdCB4PSIxMjAiIHk9IjE2MCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjQwIiByeD0iNCIgZmlsbD0iI0ZGRkZGRiIvPgo8cmVjdCB4PSIyMDAiIHk9IjE2MCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjQwIiByeD0iNCIgZmlsbD0iI0ZGRkZGRiIvPgo8cmVjdCB4PSIyODAiIHk9IjE2MCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjQwIiByeD0iNCIgZmlsbD0iI0ZGRkZGRiIvPgo8bGluZSB4MT0iMTAwIiB5MT0iMTIwIiB4Mj0iMTIwIiB5Mj0iMTIwIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMiIvPgo8bGluZSB4MT0iMTgwIiB5MT0iMTIwIiB4Mj0iMjAwIiB5Mj0iMTIwIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMiIvPgo8bGluZSB4MT0iMjYwIiB5MT0iMTIwIiB4Mj0iMjgwIiB5Mj0iMTIwIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4=",
      achievements: [
        "Decomposed monolith into 15+ microservices",
        "Improved deployment frequency by 10x",
        "Enhanced system resilience and fault tolerance",
        "Reduced infrastructure costs by 30%"
      ],
      technologies: ["Node.js", "Docker", "Kubernetes", "AWS", "Terraform", "GitHub Actions", "PostgreSQL", "Redis"],
      impact: "Enabled rapid feature development and improved system reliability",
      color: "bg-orange-100 text-orange-600",
      metrics: [
        { label: "Microservices", value: "15+", icon: Database },
        { label: "Deploy Frequency", value: "10x", icon: TrendingUp },
        { label: "Cost Reduction", value: "30%", icon: Zap }
      ]
    },
    {
      icon: Lock,
      title: "Enterprise Security Framework",
      category: "Security",
      description: "Comprehensive security framework implementation with OAuth2, JWT, and enterprise compliance standards.",
      image: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjRjhGQUZDIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjM2MCIgaGVpZ2h0PSIyMDAiIHJ4PSIxMiIgZmlsbD0iIzQ3NTU2OSIvPgo8cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIzMjAiIGhlaWdodD0iNDAiIHJ4PSI4IiBmaWxsPSIjNjM3NEE0Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZmlsbD0iI0ZGRkZGRiIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCI+U2VjdXJpdHkgRnJhbWV3b3JrPC90ZXh0Pgo8Y2lyY2xlIGN4PSIyMDAiIGN5PSIxNDAiIHI9IjQwIiBmaWxsPSIjRkZGRkZGIi8+CjxzdmcgeD0iMTgwIiB5PSIxMjAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0yMCA1IEwyMCAxNSBMMzAgMTUgTDMwIDUgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNDc1NTY5IiBzdHJva2Utd2lkdGg9IjMiLz4KPHJlY3QgeD0iMTAiIHk9IjE1IiB3aWR0aD0iMjAiIGhlaWdodD0iMTUiIGZpbGw9IiM0NzU1NjkiLz4KPC9zdmc+CjxyZWN0IHg9IjgwIiB5PSIxMDAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgcng9IjgiIGZpbGw9IiNGRkZGRkYiLz4KPHJlY3QgeD0iMjQwIiB5PSIxMDAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgcng9IjgiIGZpbGw9IiNGRkZGRkYiLz4KPHN2ZyB4PSI5MCIgeT0iMTEwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiPgo8Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTBCOTgxIiBzdHJva2Utd2lkdGg9IjQiLz4KPHBhdGggZD0iTTIwIDMwIEwyNyAzNyBMNDAgMjQiIHN0cm9rZT0iIzEwQjk4MSIgc3Ryb2tlLXdpZHRoPSI0IiBmaWxsPSJub25lIi8+Cjwvc3ZnPgo8c3ZnIHg9IjI1MCIgeT0iMTEwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiPgo8Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTBCOTgxIiBzdHJva2Utd2lkdGg9IjQiLz4KPHBhdGggZD0iTTIwIDMwIEwyNyAzNyBMNDAgMjQiIHN0cm9rZT0iIzEwQjk4MSIgc3Ryb2tlLXdpZHRoPSI0IiBmaWxsPSJub25lIi8+Cjwvc3ZnPgo8L3N2Zz4=",
      achievements: [
        "Zero security incidents post-implementation",
        "SOC 2 Type II compliance achieved",
        "Multi-factor authentication integration",
        "Automated security scanning in CI/CD"
      ],
      technologies: ["OAuth2", "JWT", "SAML", "Node.js", "Python", "AWS IAM", "Docker", "Terraform"],
      impact: "Secured applications serving 100,000+ users with enterprise-grade authentication",
      color: "bg-slate-100 text-slate-600",
      metrics: [
        { label: "Users Secured", value: "100K+", icon: Users },
        { label: "Security Incidents", value: "0", icon: Shield },
        { label: "Compliance", value: "SOC 2", icon: Lock }
      ]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-br from-slate-50 to-blue-50/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-dots-pattern opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced section header */}
          <div className="text-center mb-20">
            <Badge variant="secondary" className="mb-6 px-6 py-3 text-base font-medium bg-blue-100 text-blue-700 border-blue-200">
              🚀 Featured Projects
            </Badge>
            <h2 className="mb-8 text-gradient leading-tight">
              Impactful Solutions Across Industries
            </h2>
            <p className="text-xl max-w-4xl mx-auto text-slate-600 leading-relaxed">
              A showcase of enterprise-grade projects demonstrating expertise in building scalable, 
              secure applications that drive measurable business value and exceptional user experiences.
            </p>
          </div>
          
          {/* Enhanced projects grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Card key={index} className="project-card-hover group border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  {/* Project image */}
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <Badge className={`absolute top-4 right-4 ${project.color} border-0`}>
                      {project.category}
                    </Badge>
                  </div>
                  
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${project.color} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg group-hover:text-blue-600 transition-colors leading-tight">
                          {project.title}
                        </CardTitle>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    {/* Key metrics */}
                    <div className="grid grid-cols-3 gap-3">
                      {project.metrics.map((metric, metricIndex) => {
                        const MetricIcon = metric.icon;
                        return (
                          <div key={metricIndex} className="text-center p-3 bg-slate-50 rounded-lg">
                            <MetricIcon className="w-4 h-4 mx-auto mb-1 text-blue-600" />
                            <div className="text-lg font-bold text-slate-800">{metric.value}</div>
                            <div className="text-xs text-slate-500">{metric.label}</div>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Key achievements */}
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3 text-sm flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-blue-600" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {project.achievements.slice(0, 3).map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-xs text-slate-600 leading-relaxed">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Impact highlight */}
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                      <p className="text-sm text-blue-800 font-medium flex items-start gap-2">
                        <Zap className="w-4 h-4 mt-0.5 text-blue-600 flex-shrink-0" />
                        {project.impact}
                      </p>
                    </div>
                    
                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-3 text-sm flex items-center gap-2">
                        <Code className="w-4 h-4 text-blue-600" />
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 6).map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs px-2 py-1 bg-slate-100 hover:bg-blue-100 transition-colors">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 6 && (
                          <Badge variant="outline" className="text-xs px-2 py-1">
                            +{project.technologies.length - 6} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          {/* Enhanced call to action */}
          <div className="text-center mt-16">
            <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold mb-4 text-slate-800">
                Ready to Build Something Amazing?
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Interested in learning more about these projects or discussing how we can collaborate 
                on your next enterprise solution?
              </p>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                <ExternalLink className="w-5 h-5 mr-3" />
                Let's Connect & Collaborate
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}