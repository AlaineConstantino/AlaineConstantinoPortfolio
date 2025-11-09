import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, MapPin, Users, ChevronRight } from "lucide-react";
import { useState } from "react";

const timeline = [
  {
    period: "2024 - Present",
    title: "Executive Associate to the Director of Marketing & Sponsorship",
    company: "TOMCAT Communications, University of Santo Tomas",
    description: "Leads sponsorship campaigns, event partnerships, and marketing collaborations for university-wide events. Designs sponsor decks and manages project documentation and coordination. Oversees event sponsorship fulfillment and branding integration.",
    color: "purple",
    gradient: "from-purple-500 to-purple-600",
    location: "Manila, Philippines",
    achievements: [
      "Managed university-wide sponsorship campaigns",
      "Designed comprehensive sponsor decks",
      "Coordinated branding integration across events",
      "Led project documentation and fulfillment"
    ],
    events: ["University-wide events", "Campus partnerships"],
    skills: ["Sponsorship Management", "Event Marketing", "Client Relations"]
  },
  {
    period: "2024",
    title: "Director for Marketing & Sponsorship – CATS Talk Season 4",
    company: "TOMCAT Communications, University of Santo Tomas",
    description: "Directed marketing operations and sponsor relations for a campus broadcast program. Supervised campaign design, promotional releases, and sponsor engagement.",
    color: "pink",
    gradient: "from-pink-500 to-rose-500",
    location: "Manila, Philippines",
    achievements: [
      "Directed complete marketing operations",
      "Secured major sponsorships",
      "Supervised campaign design and execution",
      "Managed sponsor engagement strategies"
    ],
    events: ["CATS Talk Season 4"],
    skills: ["Marketing Strategy", "Sponsorship Acquisition", "Campaign Management"]
  },
  {
    period: "2023 - 2025",
    title: "Project Manager – Software Engineering & Capstone Projects",
    company: "University of Santo Tomas",
    description: "Managed full project lifecycle for web and system development projects. Tools and frameworks used: Laravel, PHP, ASP.NET, HTML, CSS, JavaScript. Oversaw task allocation, system documentation, and client presentations.",
    color: "blue",
    gradient: "from-blue-500 to-indigo-500",
    location: "Manila, Philippines",
    achievements: [
      "Managed full project lifecycles",
      "Oversaw multidisciplinary teams",
      "Coordinated client presentations",
      "Ensured project documentation compliance"
    ],
    events: ["Software Engineering 1 & 2", "Capstone 1 & 2"],
    skills: ["Project Management", "Technical Leadership", "Laravel", "ASP.NET"]
  },
  {
    period: "2021 - 2025",
    title: "Marketing & Sponsorship Coordinator",
    company: "TOMCAT Communications, University of Santo Tomas",
    description: "4 years of experience handling sponsorship and marketing. Key events: Tunog Tomasino, Table Talk, R101, UAAP S87, M.A.X 2023, Thomasian Welcome Walk, Agape 2022. Developed marketing materials, managed client communications, and executed partnership deliverables.",
    color: "green",
    gradient: "from-green-500 to-emerald-500",
    location: "Manila, Philippines",
    achievements: [
      "4 years of marketing and sponsorship experience",
      "Developed comprehensive marketing materials",
      "Managed client communications",
      "Executed partnership deliverables"
    ],
    events: ["Tunog Tomasino", "Table Talk", "R101", "UAAP S87", "M.A.X 2023", "Thomasian Welcome Walk", "Agape 2022"],
    skills: ["Marketing Materials", "Client Management", "Event Coordination"]
  },
  {
    period: "2022 - 2024",
    title: "Social Media & Creative Production Roles",
    company: "TOMCAT Communications, University of Santo Tomas",
    description: "TAGISAN 2023 – Social Media Producer: Created content calendars and promotional campaigns. OIC – Shirt Happens AVP Productions / Starfinder TikTok Productions: Directed and edited short-form video content. Thomasian Welcome Party 2024 – Games Master: Led student engagement activities.",
    color: "indigo",
    gradient: "from-indigo-500 to-purple-500",
    location: "Manila, Philippines",
    achievements: [
      "Created content calendars and campaigns",
      "Directed and edited video content",
      "Led student engagement activities",
      "Managed social media production"
    ],
    events: ["TAGISAN 2023", "Shirt Happens AVP", "Starfinder TikTok", "Thomasian Welcome Party 2024"],
    skills: ["Content Creation", "Video Editing", "Social Media Management"]
  },
  {
    period: "2022 - 2023",
    title: "Team Head — Socio-Cultural and Marketing Committee",
    company: "UST SITE-CICS (College of Information and Computing Sciences)",
    description: "Led socio-cultural and marketing initiatives for the College of Information and Computing Sciences. Coordinated events, managed communications, and fostered student engagement.",
    color: "orange",
    gradient: "from-orange-500 to-red-500",
    location: "Manila, Philippines",
    achievements: [
      "Led socio-cultural initiatives",
      "Coordinated college events",
      "Managed communications",
      "Fostered student engagement"
    ],
    events: ["College events", "Student activities"],
    skills: ["Leadership", "Event Coordination", "Communication"]
  },
  {
    period: "2021 - Present",
    title: "Member, Marketing & Sponsorship Division",
    company: "TOMCAT Communications, University of Santo Tomas",
    description: "Active member of the marketing and sponsorship division, contributing to various university events and campaigns.",
    color: "teal",
    gradient: "from-teal-500 to-cyan-500",
    location: "Manila, Philippines",
    achievements: [
      "Active division member",
      "Contributed to university events",
      "Participated in marketing campaigns",
      "Supported sponsorship initiatives"
    ],
    events: ["Various university events"],
    skills: ["Marketing Support", "Event Participation", "Team Collaboration"]
  }
];

export function ExperienceSection() {
  const [selectedExperience, setSelectedExperience] = useState<typeof timeline[0] | null>(null);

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

          <div className="space-y-16">
            {timeline.map((item, index) => (
              <div key={index} className="relative">
                {/* Timeline Circle */}
                <div className={`absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-r ${item.gradient} rounded-full border-4 border-white dark:border-gray-900 shadow-lg animate-bounce-in z-10`} style={{ animationDelay: `${index * 300}ms` }}></div>

                {/* Content Container */}
                <div className={`flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                  <div className={`ml-12 md:ml-0 w-full ${index % 2 === 0 ? 'md:w-5/12 md:pr-8' : 'md:w-5/12 md:pl-8'} animate-slide-in-${index % 2 === 0 ? 'left' : 'right'}`} style={{ animationDelay: `${index * 300 + 150}ms` }}>
                    <Card className="bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:scale-105 transition-all duration-500 transform cursor-pointer group">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <Badge className={`inline-flex text-sm font-semibold text-white bg-gradient-to-r ${item.gradient} mb-3`}>
                            {item.period}
                          </Badge>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
                                onClick={() => setSelectedExperience(item)}
                              >
                                <ChevronRight className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                                  {item.title}
                                </DialogTitle>
                              </DialogHeader>
                              <div className="space-y-6">
                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                  <MapPin className="w-4 h-4" />
                                  <span>{item.location}</span>
                                  <Calendar className="w-4 h-4 ml-4" />
                                  <span>{item.period}</span>
                                </div>

                                <div>
                                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Company</h4>
                                  <p className="text-gray-600 dark:text-gray-400">{item.company}</p>
                                </div>

                                <div>
                                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
                                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
                                </div>

                                <div>
                                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Achievements</h4>
                                  <ul className="space-y-2">
                                    {item.achievements.map((achievement, idx) => (
                                      <li key={idx} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                                        <div className={`w-2 h-2 bg-${item.color}-500 rounded-full mt-2 flex-shrink-0`}></div>
                                        <span>{achievement}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div>
                                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Events & Projects</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {item.events.map((event, idx) => (
                                      <Badge key={idx} variant="secondary" className={`bg-${item.color}-50 text-${item.color}-700 dark:bg-${item.color}-900/30 dark:text-${item.color}-300`}>
                                        {event}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Skills Demonstrated</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {item.skills.map((skill, idx) => (
                                      <Badge key={idx} variant="outline" className={`border-${item.color}-300 text-${item.color}-700 dark:border-${item.color}-600 dark:text-${item.color}-300`}>
                                        {skill}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {item.title}
                        </h3>
                        <p className={`text-gray-700 dark:text-gray-300 font-semibold mb-3`}>
                          {item.company}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                          {item.description}
                        </p>

                        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          <span>Click to explore details</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Down Arrow */}
          <div className="flex justify-center mt-16">
            <div className="animate-bounce cursor-pointer" onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}>
              <div className="w-6 h-10 border-2 border-purple-400 dark:border-purple-300 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-purple-400 dark:bg-purple-300 rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
