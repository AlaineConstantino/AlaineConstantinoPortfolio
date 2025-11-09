import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Users, Handshake, Heart, Target, Lightbulb, Award, BookOpen, Music, Gamepad2, Sparkles, Zap } from "lucide-react";
import { useState, useEffect } from "react";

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
  const [activeTab, setActiveTab] = useState<'story' | 'values' | 'hobbies'>('story');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const tabs = [
    { id: 'story', label: 'My Story', icon: BookOpen },
    { id: 'values', label: 'Core Values', icon: Heart },
    { id: 'hobbies', label: 'Beyond Work', icon: Gamepad2 }
  ];

  const storyContent = (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          From Student to Leader
        </h3>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
          Motivated and detail-oriented Information Technology student at the University of Santo Tomas with four years of experience in marketing, sponsorship, and project management through TOMCAT UST. Skilled in front-end development, event leadership, and digital communications. Passionate about technology, innovation, and creative collaboration.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-gray-700 dark:text-gray-300">4+ years in project management and marketing</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-gray-700 dark:text-gray-300">15+ organizations and leadership roles</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-700 dark:text-gray-300">20+ projects and academic achievements</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
            <span className="text-gray-700 dark:text-gray-300">Expert in research and documentation</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
            <span className="text-gray-700 dark:text-gray-300">Front-end development and web technologies</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-gray-700 dark:text-gray-300">Creative content creation and design</span>
          </div>
        </div>
      </div>
    </div>
  );

  const valuesContent = (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          What Drives Me
        </h3>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
          <CardContent className="p-0 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Target className="text-white text-xl h-6 w-6" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Excellence</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Striving for perfection in every project and delivering beyond expectations
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
          <CardContent className="p-0 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="text-white text-xl h-6 w-6" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Innovation</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Embracing new technologies and creative solutions to complex problems
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
          <CardContent className="p-0 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="text-white text-xl h-6 w-6" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Collaboration</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Building strong relationships and working effectively in diverse teams
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const hobbiesContent = (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Life Beyond Code
        </h3>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Finding balance through creativity and relaxation
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group">
          <CardContent className="p-0 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Gamepad2 className="text-white text-xl h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Gaming</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Strategic games and RPG adventures
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group">
          <CardContent className="p-0 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Music className="text-white text-xl h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Music</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Creating beats and exploring new sounds
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group">
          <CardContent className="p-0 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <BookOpen className="text-white text-xl h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Reading</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Tech blogs, novels, and personal growth
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group">
          <CardContent className="p-0 text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="text-white text-xl h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Creativity</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Digital art, photography, and design
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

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

        {/* Interactive Tabs */}
        <div className="mb-12">
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 dark:bg-gray-700 p-1 rounded-lg flex">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  variant={activeTab === tab.id ? "default" : "ghost"}
                  className={`px-6 py-2 rounded-md transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </Button>
              ))}
            </div>
          </div>

          <div className={`transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {activeTab === 'story' && storyContent}
            {activeTab === 'values' && valuesContent}
            {activeTab === 'hobbies' && hobbiesContent}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group bg-gradient-to-br ${service.gradient} p-8 hover:shadow-xl transition-all duration-500 border ${service.borderColor} transform hover:-translate-y-4 hover:rotate-1 animate-slide-up cursor-pointer`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-0">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.iconGradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-12`}>
                  <service.icon className="text-white text-2xl h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                  {service.description}
                </p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">
                    <Zap className="w-3 h-3 mr-1" />
                    Click to learn more
                  </Badge>
                </div>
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
