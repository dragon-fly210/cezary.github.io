/**
 * macOS Terminal Component
 * 
 * Functional terminal emulator with command execution, command history,
 * and authentic macOS Terminal styling. Supports basic commands and
 * portfolio-specific commands for interactive experience.
 */

import { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

interface TerminalCommand {
  command: string;
  output: string[];
  timestamp: Date;
}

export function MacOSTerminal() {
  const [commands, setCommands] = useState<TerminalCommand[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const portfolioCommands = {
    help: [
      "Available commands:",
      "  help          - Show this help message",
      "  about         - Display information about Cezary",
      "  skills        - List technical skills",
      "  experience    - Show work experience",
      "  projects      - List featured projects",
      "  contact       - Display contact information",
      "  clear         - Clear terminal",
      "  whoami        - Display current user",
      "  pwd           - Print working directory",
      "  ls            - List directory contents",
      "  date          - Show current date and time",
      "  uname         - System information"
    ],
    about: [
      "Cezary Patryk Powala",
      "Senior Software Engineer",
      "",
      "🎯 10+ years of experience in full-stack development",
      "🌍 Based in Warsaw, Poland",
      "💼 Specialized in React, Node.js, Python, and DevOps",
      "🏢 Experience across Fintech, Healthcare, Cybersecurity, and E-commerce",
      "📧 ch.bar0210@gmail.com"
    ],
    skills: [
      "Technical Skills:",
      "",
      "Frontend:",
      "  • React & Next.js (Expert)",
      "  • TypeScript (Advanced)",
      "  • Vue.js & Angular (Proficient)",
      "  • TailwindCSS (Advanced)",
      "",
      "Backend:",
      "  • Node.js (Expert)",
      "  • Python (Advanced)",
      "  • C# .NET Core (Proficient)",
      "  • Go (Intermediate)",
      "",
      "Database & Cloud:",
      "  • PostgreSQL, MongoDB, Redis",
      "  • AWS, Azure, Docker, Kubernetes",
      "  • CI/CD, Terraform, GitHub Actions"
    ],
    experience: [
      "Work Experience:",
      "",
      "🏢 Coral Team (09/2022 - Present)",
      "   Senior Software Engineer - Remote, Netherlands",
      "   • Payment dashboard development",
      "   • Microservices architecture",
      "",
      "🏢 Lucidica (03/2020 - 07/2022)",
      "   Senior Full Stack Developer - Remote, London",
      "   • HIPAA-compliant healthcare systems",
      "   • Real-time data synchronization",
      "",
      "🏢 AtlasApps (09/2018 - 02/2020)",
      "   Software Developer - Wroclaw, Poland",
      "   • Cybersecurity threat analysis",
      "   • Real-time monitoring systems",
      "",
      "🏢 Leo Technosoft (10/2015 - 08/2017)",
      "   Full Stack Developer - Singapore",
      "   • E-commerce platform development",
      "   • High-traffic system optimization"
    ],
    projects: [
      "Featured Projects:",
      "",
      "💳 Enterprise Payment Dashboard",
      "   • Processes $10M+ monthly transactions",
      "   • 99.9% uptime, sub-100ms response times",
      "   • Tech: React, Node.js, PostgreSQL, AWS",
      "",
      "🏥 HIPAA-Compliant Healthcare Platform",
      "   • 10,000+ healthcare workers",
      "   • 35% efficiency improvement",
      "   • Tech: Angular, C#, Python, AWS",
      "",
      "🛡️ Cybersecurity Threat Analysis",
      "   • 60% MTTR reduction",
      "   • Real-time threat detection",
      "   • Tech: Vue.js, Go, Python, Kubernetes",
      "",
      "🛒 High-Traffic E-commerce Platform",
      "   • 1M+ daily active users",
      "   • $50M+ annual revenue",
      "   • Tech: React, Java, Spring Boot, Redis"
    ],
    contact: [
      "Contact Information:",
      "",
      "📧 Email: ch.bar0210@gmail.com",
      "💼 LinkedIn: https://www.linkedin.com/in/cezary-p-powala-48a42a37b/",
      "📍 Location: Warsaw, Poland",
      "🕐 Timezone: CET (Central European Time)",
      "",
      "💡 Available for:",
      "  • Full-time senior engineering roles",
      "  • Technical leadership positions",
      "  • Consulting and architecture projects",
      "  • Mentoring and code review"
    ]
  };

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let output: string[] = [];

    switch (trimmedCmd) {
      case "":
        output = [];
        break;
      case "help":
        output = portfolioCommands.help;
        break;
      case "about":
        output = portfolioCommands.about;
        break;
      case "skills":
        output = portfolioCommands.skills;
        break;
      case "experience":
        output = portfolioCommands.experience;
        break;
      case "projects":
        output = portfolioCommands.projects;
        break;
      case "contact":
        output = portfolioCommands.contact;
        break;
      case "clear":
        setCommands([]);
        return;
      case "whoami":
        output = ["cezary"];
        break;
      case "pwd":
        output = ["/Users/cezary/Portfolio"];
        break;
      case "ls":
        output = ["About.md", "Skills.json", "Experience.yaml", "Projects/", "Contact.vcf"];
        break;
      case "date":
        output = [new Date().toString()];
        break;
      case "uname":
        output = ["Darwin MacBook-Pro 23.1.0 Darwin Kernel Version 23.1.0"];
        break;
      default:
        output = [`zsh: command not found: ${cmd}`, "Type 'help' for available commands."];
    }

    const newCommand: TerminalCommand = {
      command: cmd,
      output,
      timestamp: new Date()
    };

    setCommands(prev => [...prev, newCommand]);
    setCommandHistory(prev => [...prev, cmd]);
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand(currentInput);
      setCurrentInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentInput("");
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
      }
    }
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commands]);

  useEffect(() => {
    // Welcome message
    const welcomeCommand: TerminalCommand = {
      command: "system_init",
      output: [
        "Welcome to Cezary's Portfolio Terminal!",
        "macOS Terminal -- Version 2.13 (445)",
        "",
        "Type 'help' to see available commands.",
        "Type 'about' to learn more about Cezary.",
        ""
      ],
      timestamp: new Date()
    };
    setCommands([welcomeCommand]);
  }, []);

  return (
    <div className="h-full bg-black text-green-400 font-mono text-sm flex flex-col">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 border-b border-gray-700">
        <TerminalIcon className="w-4 h-4" />
        <span className="text-white text-xs font-medium">Terminal — zsh — 80×24</span>
      </div>

      {/* Terminal Content */}
      <div 
        ref={terminalRef}
        className="flex-1 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent"
        onClick={() => inputRef.current?.focus()}
      >
        {commands.map((cmd, index) => (
          <div key={index} className="mb-2">
            {cmd.command !== "system_init" && (
              <div className="flex items-center gap-2 text-blue-400">
                <span className="text-green-400">cezary@portfolio</span>
                <span className="text-white">:</span>
                <span className="text-blue-300">~/Portfolio</span>
                <span className="text-white">$</span>
                <span className="text-white">{cmd.command}</span>
              </div>
            )}
            {cmd.output.map((line, lineIndex) => (
              <div key={lineIndex} className="text-gray-300 whitespace-pre-wrap">
                {line}
              </div>
            ))}
          </div>
        ))}

        {/* Current Input Line */}
        <div className="flex items-center gap-2">
          <span className="text-green-400">cezary@portfolio</span>
          <span className="text-white">:</span>
          <span className="text-blue-300">~/Portfolio</span>
          <span className="text-white">$</span>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-white outline-none caret-green-400"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}