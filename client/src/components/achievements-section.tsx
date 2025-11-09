import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, School, Baby, Crown } from "lucide-react";

const academicRecords = [
  {
    level: "University",
    institution: "University of Santo Tomas (2025-2026)",
    icon: GraduationCap,
    color: "purple",
    achievements: [
      "BS Information Technology",
      "Project Manager for Software Engineering 1 & 2 and Capstone 1 & 2",
      "Iskolar ng Laguna Scholarship Grantee (2024-Present)",
      "Focused on software documentation, front-end development, and project coordination",
      "Coursework: Web Development, Software Engineering, Database Systems, Systems Analysis"
    ]
  },
  {
    level: "Senior High School",
    institution: "Philippine Women's University (2021)",
    icon: School,
    color: "pink",
    achievements: [
      "With High Honors",
      "Best in Research",
      "Best in Work Immersion",
      "Best in Animation",
      "Best in Academic and Professional Purposes",
      "Best in Contemporary Philippine Arts",
      "Best in Understanding Culture",
      "Best in Physical Education",
      "Best in Introduction to Philosophy",
      "Leadership Awardee",
      "President, TVL ICT Strand (Grades 11 & 12)"
    ]
  },
  {
    level: "High School",
    institution: "Liceo De Bay (2020)",
    icon: School,
    color: "blue",
    achievements: [
      "Academic Achiever",
      "Service Awardee",
      "Drum and Lyre Awardee"
    ]
  },
  {
    level: "Elementary",
    institution: "Bay Central Elementary (2016)",
    icon: Baby,
    color: "green",
    achievements: [
      "With Honors",
      "Girl Scout of the Year",
      "Best in Leadership",
      "Drum and Lyre Awardee"
    ]
  },
  {
    level: "Scholarships & Awards",
    institution: "Academic & Provincial Recognition",
    icon: Crown,
    color: "gold",
    achievements: [
      "Iskolar ng Laguna — Scholarship Grantee (2024-Present)",
      "With High Honors — Philippine Women's University CDCEC Sta. Cruz Laguna",
      "Best in Research, Animation, Work Immersion, and Leadership — PWU CDCEC Sta. Cruz Laguna",
      "Academic Achiever & Service Awardee — Liceo De Bay",
      "Girl Scout of the Year, Drum & Lyre Awardee, Best in Leadership — Bay Central Elementary",
      "Top Pupil, Best in English & Filipino — St. James Academy Prep"
    ]
  },
  {
    level: "Leadership & Activities",
    institution: "UST & Academic Organizations",
    icon: Crown,
    color: "purple",
    achievements: [
      "Executive Associate to the Director of Marketing & Sponsorship (2024-Present)",
      "Director for Marketing & Sponsorship – CATS Talk Season 4 (2024)",
      "Marketing & Sponsorship Coordinator (2021-2025)",
      "Team Head — Socio-Cultural and Marketing Committee, UST SITE-CICS (2022-2023)",
      "Block Secretary (1st & 2nd Year), Block President (3rd & 4th Year)",
      "Member, Marketing & Sponsorship Division, TOMCAT UST (2021-Present)",
      "Member, UST CICS Community Singing (2022-2023)"
    ]
  }
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">
              Achievements & Leadership
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Consistent top performer across all educational levels
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {academicRecords.map((record, index) => (
            <Card
              key={index}
              className={`bg-white dark:bg-gray-800 p-8 shadow-lg border border-${record.color}-100 dark:border-${record.color}-800 hover:shadow-2xl hover:scale-105 transition-all duration-500 transform animate-bounce-in`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 bg-gradient-to-r from-${record.color}-500 to-${record.color}-600 rounded-xl flex items-center justify-center`}>
                    <record.icon className="text-white text-xl h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <h3 className={`text-xl font-bold text-${record.color}-600 dark:text-${record.color}-400`}>
                      {record.level}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {record.institution}
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  {record.achievements.map((achievement, achievementIndex) => (
                    <div key={achievementIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
