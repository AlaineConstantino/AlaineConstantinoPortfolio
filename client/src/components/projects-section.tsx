import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Play, Eye, Star, TrendingUp, Calendar, Users, FileText, Image } from "lucide-react";
import { useState, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const projects = [
  {
    title: "ProfConnect: Never Missed a Consultation with Your CICS Professors",
    year: "2025",
    role: "Project Manager",
    technologies: ["Laravel", "PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    description: "Served as Project Manager, overseeing the planning, coordination, and execution of a consultation management system for the UST College of Information and Computing Sciences (CICS). Led documentation efforts including project proposals, system design specifications, and user manuals. Managed a multidisciplinary team, ensuring deliverables were met according to timelines and academic standards. Facilitated communication between developers, designers, and stakeholders to maintain project alignment.",
    highlights: [
      "Full project lifecycle management",
      "Multidisciplinary team coordination",
      "Comprehensive documentation",
      "Stakeholder communication"
    ],
    color: "purple",
    gradient: "from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20",
    images: ["/Projects/Capture.PNG", "/Projects/Capture1.PNG", "/Projects/Capture2.PNG", "/Projects/Capture3.PNG", "/Projects/Capture4.PNG", "/Projects/Capture5.PNG", "/Projects/Capture6.PNG", "/Projects/Capture7.PNG", "/Projects/Capture8.PNG", "/Projects/Capture9.PNG", "/Projects/Capture10.PNG", "/Projects/1Capture.PNG"]
  },
  {
    title: "SE LIWANAG: Little Wanderer Appointment Gateway",
    year: "2024",
    role: "Project Manager & Head of Documentation",
    technologies: ["ASP.NET", "C#", "SQL Server", "HTML", "CSS", "JavaScript"],
    description: "Acted as Project Manager and Head of Documentation, responsible for project tracking, workflow organization, and report preparation. Authored key project documentation such as SPMP, SRS, SDS, STP and final defense materials. Coordinated with technical teams for milestone updates and ensured project compliance with client and academic requirements. Maintained detailed documentation to support system continuity and knowledge transfer.",
    highlights: [
      "Comprehensive project documentation",
      "Technical team coordination",
      "Academic compliance management",
      "Knowledge transfer support"
    ],
    color: "blue",
    gradient: "from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20",
    images: ["/Projects/2.jpg", "/Projects/3.jpg", "/Projects/4.jpg", "/Projects/5.jpg", "/Projects/6.jpg", "/Projects/7.jpg", "/Projects/8.jpg", "/Projects/9.jpg", "/Projects/10.jpg", "/Projects/11.jpg", "/Projects/12.jpg", "/Projects/13.jpg", "/Projects/14.jpg", "/Projects/15.jpg", "/Projects/16.jpg", "/Projects/17.jpg"]
  }
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const toggleDemoMode = () => {
    setIsDemoMode(!isDemoMode);
  };

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Academic projects showcasing technical expertise and project management skills
          </p>
          <div className="mt-6">
            <Button
              onClick={toggleDemoMode}
              variant="outline"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300"
            >
              <Play className="w-4 h-4 mr-2" />
              {isDemoMode ? "Exit Demo Mode" : "Enter Demo Mode"}
            </Button>
          </div>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`bg-white dark:bg-gray-800 border border-${project.color}-200 dark:border-${project.color}-800 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer group ${isDemoMode ? 'animate-pulse' : ''}`}
              onClick={() => setSelectedProject(project)}
            >
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className={`bg-${project.color}-100 text-${project.color}-800 dark:bg-${project.color}-900/50 dark:text-${project.color}-200 group-hover:scale-110 transition-transform`}>
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.year}
                      </Badge>
                      <Badge variant="outline" className={`border-${project.color}-300 text-${project.color}-700 dark:border-${project.color}-600 dark:text-${project.color}-300 group-hover:scale-110 transition-transform`}>
                        <Users className="w-3 h-3 mr-1" />
                        {project.role}
                      </Badge>
                      {isDemoMode && (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200 animate-bounce">
                          <Star className="w-3 h-3 mr-1" />
                          Live Demo
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex gap-2 mt-4 lg:mt-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open('https://github.com/AlaineConstantino/profconnect', '_blank');
                      }}
                    >
                      <Github className="w-4 h-4 mr-1" />
                      Code
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open('https://drive.google.com/drive/folders/1m-VurpGe6CgdgaAmn-7I6TFWnaNHsRfT?usp=drive_link', '_blank');
                      }}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Demo
                    </Button>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className={`bg-${project.color}-50 text-${project.color}-700 dark:bg-${project.color}-900/30 dark:text-${project.color}-300 hover:scale-105 transition-transform cursor-pointer`}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Could add tech-specific actions here
                        }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6 line-clamp-3 group-hover:line-clamp-none transition-all">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-purple-600" />
                    Key Highlights
                  </h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <div key={highlightIndex} className="flex items-center text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                        <div className={`w-2 h-2 bg-${project.color}-500 rounded-full mr-3 group-hover:scale-125 transition-transform`}></div>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>Click to explore details</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>Interactive demo available</span>
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {selectedProject.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <Badge className={`bg-${selectedProject.color}-100 text-${selectedProject.color}-800`}>
                        <Calendar className="w-3 h-3 mr-1" />
                        {selectedProject.year}
                      </Badge>
                      <Badge variant="outline" className={`border-${selectedProject.color}-300 text-${selectedProject.color}-700`}>
                        <Users className="w-3 h-3 mr-1" />
                        {selectedProject.role}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedProject(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </Button>
                </div>

                <div className="space-y-6">
                  {selectedProject.images && selectedProject.images.length > 0 && (
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                        <Image className="w-5 h-5 mr-2 text-purple-600" />
                        Project Gallery
                      </h4>
                      <Carousel className="w-full max-w-2xl mx-auto">
                        <CarouselContent>
                          {selectedProject.images.map((image, idx) => (
                            <CarouselItem key={idx}>
                              <div className="p-1">
                                <img
                                  src={image}
                                  alt={`${selectedProject.title} screenshot ${idx + 1}`}
                                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                                  onError={(e) => {
                                    e.currentTarget.src = '/placeholder-image.png'; // Fallback image
                                  }}
                                />
                              </div>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Project Description</h4>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className={`bg-${selectedProject.color}-50 text-${selectedProject.color}-700`}>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Key Achievements</h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {selectedProject.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center text-gray-600 dark:text-gray-400">
                          <div className={`w-2 h-2 bg-${selectedProject.color}-500 rounded-full mr-3`}></div>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button
                      className={`bg-${selectedProject.color}-600 hover:bg-${selectedProject.color}-700 text-white`}
                      onClick={() => window.open(selectedProject.title.includes('ProfConnect') ? 'https://github.com/AlaineConstantino/profconnect' : 'https://github.com/MicroGltch/LIWANAG', '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Source Code
                    </Button>
                    <Button
                      variant="outline"
                      className={`border-${selectedProject.color}-300 text-${selectedProject.color}-700 hover:bg-${selectedProject.color}-50`}
                      onClick={() => window.open(selectedProject.title.includes('ProfConnect') ? 'https://drive.google.com/drive/folders/1m-VurpGe6CgdgaAmn-7I6TFWnaNHsRfT?usp=drive_link' : 'https://drive.google.com/drive/folders/1juoQYhdxrjoecTfW2MsjnHphx3WVwFDi?usp=drive_link', '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Scroll Down Arrow */}
        <div className="flex justify-center mt-16">
          <div className="animate-bounce cursor-pointer" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="w-6 h-10 border-2 border-purple-400 dark:border-purple-300 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-purple-400 dark:bg-purple-300 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
