import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Building, Crown, CalendarDays, Star, Award, Users, Briefcase } from "lucide-react";

interface StatisticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "projects" | "organizations" | "leadership" | "experience";
}

const modalData = {
  projects: {
    title: "Projects & Awards Excellence",
    description: "Comprehensive portfolio of successful projects and recognition across multiple domains",
    items: [
      {
        icon: Trophy,
        title: "2024 - Senior Leadership",
        subtitle: "Executive Project Management",
        color: "purple",
        count: "1"
      },
      {
        icon: Star,
        title: "2023 - Technical Growth", 
        subtitle: "Full-Stack Development Mastery",
        color: "blue",
        count: "1"
      },
      {
        icon: Award,
        title: "2022 - Team Building",
        subtitle: "Cross-functional Coordination",
        color: "pink",
        count: "1"
      },
      {
        icon: Crown,
        title: "2021 - Foundation",
        subtitle: "Academic & Professional Start",
        color: "green",
        count: "1"
      }
    ]
  },
  organizations: {
    title: "Organizational Impact",
    description: "Proven track record across diverse organizations and academic institutions",
    items: [
      {
        icon: Building,
        title: "TOMCAT & Academic Projects",
        subtitle: "Senior Project Manager & Executive Associate",
        color: "purple",
        count: "2024-Present"
      },
      {
        icon: Users,
        title: "Cats Talk S4",
        subtitle: "Director for Marketing and Sponsorship", 
        color: "pink",
        count: "2024"
      },
      {
        icon: Briefcase,
        title: "Table Talk & Tunog Tomasino",
        subtitle: "Multi-Role Project Coordinator",
        color: "blue",
        count: "2023-2024"
      },
      {
        icon: Star,
        title: "Philippine Women's University",
        subtitle: "Academic Excellence & Leadership",
        color: "green",
        count: "2020-2024"
      }
    ]
  },
  leadership: {
    title: "Leadership Excellence",
    description: "Demonstrated leadership capabilities across technical and organizational domains",
    items: [
      {
        icon: Crown,
        title: "Executive Associate",
        subtitle: "TOMCAT Strategic Leadership",
        color: "purple",
        count: "2024"
      },
      {
        icon: Users,
        title: "Marketing Director",
        subtitle: "Cats Talk S4 Leadership",
        color: "pink",
        count: "2024"
      },
      {
        icon: Briefcase,
        title: "Project Coordinator",
        subtitle: "Multi-organizational Leadership",
        color: "blue",
        count: "2023-2024"
      },
      {
        icon: Star,
        title: "Academic Leadership",
        subtitle: "Animation Leadership Awardee",
        color: "green",
        count: "2020-2023"
      }
    ]
  },
  experience: {
    title: "Years of Excellence",
    description: "Consistent high performance across technical development, project management, and leadership roles",
    items: [
      {
        icon: Crown,
        title: "2024 - Senior Leadership",
        subtitle: "Executive-level project management and strategic planning",
        color: "purple",
        count: "1"
      },
      {
        icon: Star,
        title: "2023 - Technical Growth",
        subtitle: "Advanced full-stack development and system architecture",
        color: "blue",
        count: "1"
      },
      {
        icon: Award,
        title: "2022 - Team Building",
        subtitle: "Cross-functional team coordination and stakeholder management",
        color: "pink",
        count: "1"
      },
      {
        icon: Trophy,
        title: "2021 - Foundation",
        subtitle: "Communication apprentice to project manager transition",
        color: "green",
        count: "1"
      }
    ]
  }
};

export function StatisticsModal({ isOpen, onClose, type }: StatisticsModalProps) {
  const data = modalData[type];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={data.title} description={data.description}>
      <div className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.items.map((item, index) => (
            <Card
              key={index}
              className={`bg-gradient-to-br from-${item.color}-900/30 to-${item.color}-800/20 border border-${item.color}-700/50 hover:border-${item.color}-500 transition-all duration-300 transform hover:scale-105`}
            >
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r from-${item.color}-500 to-${item.color}-600 rounded-xl flex items-center justify-center`}>
                    <item.icon className="text-white h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-white font-semibold text-lg">
                        {item.title}
                      </h3>
                      <span className={`text-${item.color}-400 font-bold text-lg`}>
                        {item.count}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Modal>
  );
}