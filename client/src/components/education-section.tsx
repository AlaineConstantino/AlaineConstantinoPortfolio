import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, BookOpen, Calendar } from "lucide-react";

const education = [
  {
    level: "Bachelor of Science in Information Technology",
    institution: "University of Santo Tomas",
    location: "Manila, Philippines",
    period: "2021 - 2025/2026",
    status: "Expected Graduation",
    gpa: null,
    coursework: [
      "Web Development",
      "Software Engineering",
      "Database Systems",
      "Systems Analysis",
      "Project Management",
      "Data Structures & Algorithms"
    ],
    achievements: [
      "Project Manager for Software Engineering 1 & 2 and Capstone 1 & 2",
      "Iskolar ng Laguna Scholarship Grantee (2024-Present)",
      "Focused on software documentation, front-end development, and project coordination"
    ],
    color: "purple",
    icon: GraduationCap
  },
  {
    level: "Senior High School",
    institution: "Philippine Women's University – Sta. Cruz",
    location: "Laguna, Philippines",
    period: "Graduated 2021",
    status: "With High Honors",
    gpa: null,
    coursework: [
      "Information and Communications Technology (ICT)",
      "Research",
      "Animation",
      "Academic and Professional Purposes"
    ],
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
    ],
    color: "pink",
    icon: Award
  },
  {
    level: "High School",
    institution: "Liceo De Bay",
    location: "Laguna, Philippines",
    period: "Graduated 2020",
    status: "Academic Achiever",
    gpa: null,
    coursework: [],
    achievements: [
      "Academic Achiever",
      "Service Awardee",
      "Drum and Lyre Awardee"
    ],
    color: "blue",
    icon: BookOpen
  },
  {
    level: "Elementary",
    institution: "Bay Central Elementary School",
    location: "Laguna, Philippines",
    period: "Graduated 2016",
    status: "With Honors",
    gpa: null,
    coursework: [],
    achievements: [
      "With Honors",
      "Girl Scout of the Year",
      "Best in Leadership",
      "Drum and Lyre Awardee"
    ],
    color: "green",
    icon: Award
  },
  {
    level: "Nursery & Kindergarten",
    institution: "St. James Academy Prep",
    location: "Laguna, Philippines",
    period: "Completed",
    status: "Top Pupil",
    gpa: null,
    coursework: [],
    achievements: [
      "Top Pupil (2nd Batch)",
      "Best in English",
      "Best in Filipino"
    ],
    color: "yellow",
    icon: Award
  }
];

export function EducationSection() {
  return (
    <section id="education" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">
              Education & Academic Excellence
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Academic journey showcasing consistent excellence and leadership
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <Card
              key={index}
              className={`bg-white dark:bg-gray-800 shadow-lg border border-${edu.color}-100 dark:border-${edu.color}-800 hover:shadow-2xl hover:scale-105 transition-all duration-500 transform animate-slide-up`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 bg-gradient-to-r from-${edu.color}-500 to-${edu.color}-600 rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <edu.icon className="text-white text-2xl h-8 w-8" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          {edu.level}
                        </h3>
                        <p className="text-lg text-gray-700 dark:text-gray-300 font-semibold mb-1">
                          {edu.institution}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">
                          {edu.location}
                        </p>
                      </div>

                      <div className="flex flex-col items-start lg:items-end gap-2">
                        <Badge className={`bg-${edu.color}-100 text-${edu.color}-800 dark:bg-${edu.color}-900/50 dark:text-${edu.color}-200`}>
                          <Calendar className="w-3 h-3 mr-1" />
                          {edu.period}
                        </Badge>
                        {edu.status && (
                          <Badge variant="outline" className={`border-${edu.color}-300 text-${edu.color}-700 dark:border-${edu.color}-600 dark:text-${edu.color}-300`}>
                            {edu.status}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {edu.coursework.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          Relevant Coursework
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course, courseIndex) => (
                            <Badge
                              key={courseIndex}
                              variant="secondary"
                              className={`bg-${edu.color}-50 text-${edu.color}-700 dark:bg-${edu.color}-900/30 dark:text-${edu.color}-300`}
                            >
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {edu.achievements.length > 0 && (
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          Achievements & Honors
                        </h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {edu.achievements.map((achievement, achievementIndex) => (
                            <div key={achievementIndex} className="flex items-center text-gray-600 dark:text-gray-400">
                              <div className={`w-2 h-2 bg-${edu.color}-500 rounded-full mr-3 flex-shrink-0`}></div>
                              <span className="text-sm">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Scroll Down Arrow */}
        <div className="flex justify-center mt-16">
          <div className="animate-bounce cursor-pointer" onClick={() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="w-6 h-10 border-2 border-purple-400 dark:border-purple-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-purple-400 dark:bg-purple-300 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
