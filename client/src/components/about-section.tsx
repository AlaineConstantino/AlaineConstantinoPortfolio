import { Card, CardContent } from "@/components/ui/card";
import { FileText, Users, Handshake } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Research & Documentation",
    description: "Expert in research methodology, documentation, and academic writing with multiple \"Best in Research\" awards",
    gradient: "from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
    iconGradient: "from-green-500 to-emerald-600",
    borderColor: "border-green-100 dark:border-green-800 hover:border-green-300 dark:hover:border-green-600"
  },
  {
    icon: Users,
    title: "Project Management",
    description: "4 years as Project Manager with proven track record in team coordination and stakeholder management",
    gradient: "from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
    iconGradient: "from-blue-500 to-indigo-600",
    borderColor: "border-blue-100 dark:border-blue-800 hover:border-blue-300 dark:hover:border-blue-600"
  },
  {
    icon: Handshake,
    title: "Marketing & Partnerships",
    description: "Experienced in sponsorship coordination, partnership development, and client communication",
    gradient: "from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20",
    iconGradient: "from-pink-500 to-rose-600",
    borderColor: "border-pink-100 dark:border-pink-800 hover:border-pink-300 dark:hover:border-pink-600"
  }
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">
              Why Companies Choose Me
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Perfect blend of technical expertise and leadership excellence
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group bg-gradient-to-br ${service.gradient} p-8 hover:shadow-xl transition-all duration-500 border ${service.borderColor} transform hover:-translate-y-4 hover:rotate-1 animate-slide-up`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-0">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.iconGradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="text-white text-2xl h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Scroll Down Arrow */}
        <div className="flex justify-center mt-16">
          <div className="animate-bounce cursor-pointer" onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="w-6 h-10 border-2 border-purple-400 dark:border-purple-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-purple-400 dark:bg-purple-300 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
