import { useEffect, useRef, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { StatisticsModal } from "@/components/statistics-modal";
import {
  Code,
  Smartphone,
  Database,
  Video,
  Palette,
  Search,
  PenTool,
  Users,
  Handshake,
  MessageCircle,
  BarChart,
  Calendar,
  Trophy,
  Building,
  Crown,
  CalendarDays,
  FileText
} from "lucide-react";

const technicalSkills = [
  { name: "HTML/CSS", percentage: 92, icon: Code, color: "orange" },
  { name: "JavaScript", percentage: 80, icon: Code, color: "blue" },
  { name: "PHP", percentage: 78, icon: Code, color: "purple" },
  { name: "Laravel", percentage: 85, icon: Code, color: "red" },
  { name: "ASP.NET", percentage: 82, icon: Code, color: "indigo" },
  { name: "Java", percentage: 75, icon: Code, color: "green" },
  { name: "Python (Basic)", percentage: 70, icon: Code, color: "yellow" },
  { name: "Android Studio (Basic)", percentage: 68, icon: Smartphone, color: "green" },
  { name: "Web Development", percentage: 88, icon: Code, color: "purple" },
  { name: "Database Systems", percentage: 83, icon: Database, color: "blue" }
];

const creativeSkills = [
  { name: "CapCut Video Editing", percentage: 90, icon: Video, color: "pink" },
  { name: "Canva Design", percentage: 85, icon: Palette, color: "blue" },
  { name: "Research & Documentation", percentage: 95, icon: Search, color: "green" },
  { name: "Content Creation", percentage: 88, icon: PenTool, color: "purple" },
  { name: "Graphic Design", percentage: 82, icon: Palette, color: "orange" },
  { name: "Photography", percentage: 78, icon: PenTool, color: "indigo" }
];

const professionalSkills = [
  { name: "Project Management", percentage: 95, icon: Users, color: "purple" },
  { name: "Team Leadership", percentage: 92, icon: Users, color: "blue" },
  { name: "Sponsorship Coordination", percentage: 90, icon: Handshake, color: "pink" },
  { name: "Marketing Strategy", percentage: 88, icon: BarChart, color: "indigo" },
  { name: "Client Communication", percentage: 93, icon: MessageCircle, color: "green" },
  { name: "Event Coordination", percentage: 85, icon: Calendar, color: "orange" },
  { name: "Software Documentation", percentage: 90, icon: FileText, color: "teal" },
  { name: "Front-End Development", percentage: 85, icon: Code, color: "cyan" }
];

const metrics = [
  { value: "20+", label: "Projects & Awards", icon: Trophy, color: "blue" },
  { value: "15+", label: "Organizations", icon: Building, color: "purple" },
  { value: "12+", label: "Leadership Roles", icon: Crown, color: "green" },
  { value: "4+", label: "Years Experience", icon: CalendarDays, color: "pink" }
];

function SkillBar({ skill, delay = 0 }: { skill: any; delay?: number }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          setTimeout(() => {
            setProgress(skill.percentage);
          }, delay);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [skill.percentage, delay, isVisible]);

  return (
    <div
      ref={ref}
      className="space-y-2 cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        // Add click interaction - could show detailed info or animate
        setProgress(isHovered ? skill.percentage + 5 : skill.percentage);
        setTimeout(() => setProgress(skill.percentage), 300);
      }}
    >
      <div className="flex justify-between items-center">
        <span className="font-semibold text-gray-900 dark:text-white flex items-center group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
          <skill.icon className={`text-${skill.color}-500 mr-2 h-4 w-4 group-hover:scale-110 transition-transform`} />
          {skill.name}
        </span>
        <span className={`text-${skill.color}-600 dark:text-${skill.color}-400 font-bold group-hover:scale-110 transition-transform`}>
          {skill.percentage}%
        </span>
      </div>
      <div className="relative">
        <Progress
          value={progress}
          className="h-3 group-hover:h-4 transition-all duration-300"
          style={{
            transition: "all 1.5s ease-out"
          }}
        />
        {isHovered && (
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
            Click to boost!
          </div>
        )}
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [modalType, setModalType] = useState<"projects" | "organizations" | "leadership" | "experience" | null>(null);

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">
              Technical & Professional Skills
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Ready for IT industry, marketing roles, and project management positions
          </p>
        </div>
        
        {/* Technical Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-blue-600 dark:text-blue-400">
            Technical Skills
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {technicalSkills.slice(0, 5).map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={index * 200} />
              ))}
            </div>
            <div className="space-y-6">
              {technicalSkills.slice(5).map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={(index + 5) * 200} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Creative Tools & Research */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-pink-600 dark:text-pink-400">
            Creative Tools & Research
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {creativeSkills.slice(0, 2).map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={index * 200} />
              ))}
            </div>
            <div className="space-y-6">
              {creativeSkills.slice(2).map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={(index + 2) * 200} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Professional & Leadership Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-purple-600 dark:text-purple-400">
            Professional & Leadership Skills
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {professionalSkills.slice(0, 4).map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={index * 200} />
              ))}
            </div>
            <div className="space-y-6">
              {professionalSkills.slice(4).map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} delay={(index + 4) * 200} />
              ))}
            </div>
          </div>
        </div>
        
        {/* Achievement Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <Card
              key={index}
              className={`text-center p-6 bg-gradient-to-br from-${metric.color}-50 to-${metric.color}-100 dark:from-${metric.color}-900/20 dark:to-${metric.color}-900/30 border border-${metric.color}-100 dark:border-${metric.color}-800 cursor-pointer group transform hover:scale-105 hover:shadow-xl transition-all duration-300`}
              onClick={() => {
                const type = metric.label.includes("Projects") ? "projects" : 
                            metric.label.includes("Organizations") ? "organizations" :
                            metric.label.includes("Leadership") ? "leadership" : "experience";
                setModalType(type);
              }}
            >
              <CardContent className="p-0">
                <div className={`w-12 h-12 bg-gradient-to-r from-${metric.color}-500 to-${metric.color}-600 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <metric.icon className="text-white text-xl h-6 w-6" />
                </div>
                <div className={`text-3xl font-bold text-${metric.color}-600 dark:text-${metric.color}-400 mb-1 group-hover:text-${metric.color}-500 transition-colors`}>
                  {metric.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                  {metric.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Statistics Modal */}
        {modalType && (
          <StatisticsModal 
            isOpen={!!modalType} 
            onClose={() => setModalType(null)} 
            type={modalType} 
          />
        )}
      </div>
    </section>
  );
}
