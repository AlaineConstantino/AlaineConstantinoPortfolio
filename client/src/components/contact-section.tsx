import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Phone, Rocket } from "lucide-react";
import { SiFacebook } from "react-icons/si";

const contactOptions = [
  {
    icon: Mail,
    title: "Email", 
    subtitle: "Quick Response",
    href: "mailto:contact@alaine.com"
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    subtitle: "Professional Network", 
    href: "https://linkedin.com/in/alaine-constantino"
  },
  {
    icon: SiFacebook,
    title: "Facebook",
    subtitle: "Social Connect",
    href: "https://facebook.com/alaine.constantino"
  },
  {
    icon: Phone,
    title: "Call",
    subtitle: "Immediate Contact",
    href: "tel:+1234567890"
  }
];

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-indigo-700 dark:from-purple-900 dark:via-pink-900 dark:to-indigo-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-pink-400/20 to-transparent"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Hire Excellence?
          </h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Let's discuss how I can contribute to your organization's success
          </p>
        </div>
        
        {/* Contact Options */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {contactOptions.map((option, index) => (
            <Card
              key={index}
              className="group glass-card text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-105 cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-3">
                  <option.icon className="text-2xl h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{option.title}</h3>
                <p className="text-sm text-purple-100">{option.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Main CTA Button */}
        <Button 
          size="lg"
          className="bg-white text-purple-600 hover:bg-gray-100 font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-200"
        >
          <Rocket className="mr-3 h-5 w-5" />
          Start the Conversation
        </Button>
      </div>
    </section>
  );
}
