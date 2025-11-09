import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Handshake, Sparkles, Zap, Star } from "lucide-react";
import { StatisticsModal } from "@/components/statistics-modal";

export function HeroSection() {
  const [modalType, setModalType] = useState<"projects" | "organizations" | "leadership" | "experience" | null>(null);
  const [currentTitle, setCurrentTitle] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const titles = [
    "Project Manager",
    "Marketing Strategist",
    "Web Developer",
    "TOMCAT Executive Associate",
    "IT Student Leader"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentTitle((prev) => (prev + 1) % titles.length);
        setIsTyping(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-16 min-h-screen gradient-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 via-pink-400/10 to-transparent dark:from-purple-600/20 dark:via-pink-600/20 dark:to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        {/* Status Badge */}
        <div className="text-center mb-8 animate-fade-in">
          <Badge className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/50 dark:to-pink-900/50 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-700">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Open for IT & Marketing Opportunities
          </Badge>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-slide-up">
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="gradient-text">
                  Alaine Nicole
                </span>
                <br />
                <span className="text-gray-900 dark:text-white">D. Constantino</span>
              </h1>
              <div className="mt-6 space-y-2 text-xl text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  <p className="font-medium">
                    <span className={`inline-block transition-all duration-500 ${isTyping ? 'opacity-100' : 'opacity-0'}`}>
                      {titles[currentTitle]}
                    </span>
                    <span className={`ml-1 text-purple-600 dark:text-purple-400 ${isTyping ? 'animate-pulse' : ''}`}>|</span>
                  </p>
                </div>
                <p className="font-medium">Marketing Strategist & Web Development Specialist</p>
                <p className="text-lg text-purple-600 dark:text-purple-400 font-semibold">
                  BS Information Technology Student | TOMCAT Executive Associate
                </p>
                <p className="text-base text-gray-500 dark:text-gray-400">
                  Focused on software documentation, front-end development, and project coordination
                </p>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/Constantino_AlaineNicole_Resume.pdf"
                download="Alaine_Nicole_Constantino_Resume.pdf"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 h-11 px-8 py-2"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-600 hover:text-white transform hover:scale-105 transition-all duration-200"
              >
                <Handshake className="mr-2 h-4 w-4" />
                Hire Me Now
              </Button>
            </div>
            
            {/* Interactive Statistics */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div
                className="text-center cursor-pointer group transform hover:scale-110 transition-all duration-300 relative"
                onClick={() => setModalType("organizations")}
              >
                <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300 group-hover:animate-pulse">
                  15+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  Organizations
                </div>
                <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-purple-500">
                  Click to explore
                </div>
              </div>
              <div
                className="text-center cursor-pointer group transform hover:scale-110 transition-all duration-300 relative"
                onClick={() => setModalType("projects")}
              >
                <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Zap className="w-4 h-4 text-yellow-400 animate-bounce" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent group-hover:from-pink-500 group-hover:to-purple-500 transition-all duration-300 group-hover:animate-pulse">
                  20+
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                  Projects & Awards
                </div>
                <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-pink-500">
                  Click to explore
                </div>
              </div>
              <div
                className="text-center cursor-pointer group transform hover:scale-110 transition-all duration-300 relative"
                onClick={() => setModalType("experience")}
              >
                <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-purple-500 group-hover:to-indigo-500 transition-all duration-300 group-hover:animate-pulse">
                  4
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  Years PM Experience
                </div>
                <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-indigo-500">
                  Click to explore
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Profile Image */}
          <div className="flex justify-center lg:justify-end animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl blur-2xl opacity-30 animate-pulse-glow"></div>
              <img 
                src="https://static.readdy.ai/image/ef5cf9ef41f395dd7b2d3c85d0013cb0/e4812318537183eab2154dfa4bb13dbf.jfif" 
                alt="Alaine Nicole Constantino - Professional Portrait" 
                className="relative w-80 h-96 lg:w-96 lg:h-[480px] object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-gray-700 animate-float" 
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Arrow */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
        <div className="w-6 h-10 border-2 border-white dark:border-gray-300 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white dark:bg-gray-300 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
      
      {/* Statistics Modal */}
      {modalType && (
        <StatisticsModal 
          isOpen={!!modalType} 
          onClose={() => setModalType(null)} 
          type={modalType} 
        />
      )}
    </section>
  );
}
