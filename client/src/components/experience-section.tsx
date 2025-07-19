import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const timeline = [
  {
    period: "2024 - Present",
    title: "Senior Project Manager & Executive Associate",
    company: "TOMCAT & Academic Projects",
    description: "Leading complex project portfolios, managing cross-functional teams, and coordinating with external stakeholders. Specializing in marketing strategy and sponsorship acquisition.",
    color: "purple",
    gradient: "from-purple-500 to-purple-600"
  },
  {
    period: "2024",
    title: "Director for Marketing and Sponsorship",
    company: "Cats Talk S4",
    description: "Directed comprehensive marketing strategies, secured major sponsorships through strategic partnerships, and managed multi-channel communication campaigns.",
    color: "pink",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    period: "2023-2024",
    title: "Multi-Role Project Coordinator",
    company: "Various Organizations",
    description: "Project Manager for academic initiatives, Sponsorship Coordinator for Table Talk & Tunog Tomasino, Content Creator for UAEP S87, leading technical and creative projects.",
    color: "blue",
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    period: "2021-2023",
    title: "Foundation & Growth Phase",
    company: "Academic & Organizational Projects",
    description: "Started as Communication Apprentice, advanced to Project Manager role, building expertise in team leadership, technical skills, and stakeholder management.",
    color: "green",
    gradient: "from-green-500 to-emerald-500"
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-900 dark:to-purple-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">
              Career Progression
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            From apprentice to executive leadership and project management
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-400 via-pink-400 to-indigo-400"></div>
          
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className="relative flex flex-col md:flex-row items-start md:items-center">
                <div className={`absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-r ${item.gradient} rounded-full border-4 border-white dark:border-gray-900 shadow-lg animate-bounce-in`} style={{ animationDelay: `${index * 300}ms` }}></div>
                
                <div className={`ml-12 md:ml-0 ${index % 2 === 0 ? 'md:w-1/2 md:pr-8 md:text-right animate-slide-in-left' : 'md:w-1/2 md:pl-8 animate-slide-in-right'}`} style={{ animationDelay: `${index * 300 + 150}ms` }}>
                  <Card className="bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:scale-105 transition-all duration-500 transform">
                    <CardContent className="p-6">
                      <Badge className={`text-sm font-semibold text-${item.color}-600 dark:text-${item.color}-400 bg-${item.color}-100 dark:bg-${item.color}-900/50 mb-3`}>
                        {item.period}
                      </Badge>
                      <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className={`text-${item.color}-600 dark:text-${item.color}-400 font-semibold mb-3`}>
                        {item.company}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
