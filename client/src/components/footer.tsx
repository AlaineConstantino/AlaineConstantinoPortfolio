import { Linkedin, Mail, Phone, MessageCircle } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";

const expertise = [
  "Executive Leadership",
  "Marketing Strategy", 
  "Sponsorship Management",
  "Web Development",
  "Academic Excellence"
];

const quickLinks = [
  "About Excellence",
  "Career Journey",
  "Academic Record", 
  "Hire Me"
];

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/alaine-nicole-constantino-4004002bb/", color: "blue" },
  { icon: SiFacebook, href: "https://www.facebook.com/alainenicole.constantino10", color: "blue" },
  { icon: SiInstagram, href: "https://www.instagram.com/alaineconstantino?igsh=dGZheTkxZnlnN3hh&utm_source=qr", color: "pink" },
  { icon: MessageCircle, href: "https://www.facebook.com/messages/e2ee/t/25856395500640877/", color: "blue" },
  { icon: Mail, href: "mailto:alaineconstantino@gmail.com", color: "purple" },
  { icon: Phone, href: "tel:+639307720889", color: "green" }
];

export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Alaine Nicole D. Constantino
            </h3>
            <p className="text-gray-400 mb-4">Marketing & Communications Expert</p>
            <p className="text-gray-400 mb-4">Proven Academic & Leadership Excellence</p>
            <p className="text-gray-400">Ready to Drive Your Success</p>
          </div>
          
          {/* Expertise */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-400">Expertise</h4>
            <ul className="space-y-2 text-gray-400">
              {expertise.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          
          {/* Quick Connect */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-400">Quick Connect</h4>
            <ul className="space-y-2 text-gray-400 mb-6">
              {quickLinks.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-10 h-10 bg-${social.color}-600 rounded-full flex items-center justify-center hover:bg-${social.color}-700 transition-colors`}
                >
                  <social.icon className="text-white h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            2024 Alaine Nicole D. Constantino • 
            <span className="text-purple-400 font-semibold ml-1">Ready to Excel in Your Organization</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
