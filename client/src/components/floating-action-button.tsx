import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, Linkedin, Phone, ChevronUp } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";

export function FloatingActionButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  const actions = [
    { icon: Mail, label: "Email", href: "mailto:alaineconstantino@gmail.com", color: "bg-purple-600" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/alaine-nicole-constantino-4004002bb/", color: "bg-blue-600" },
    { icon: MessageCircle, label: "Messenger", href: "https://www.facebook.com/messages/e2ee/t/25856395500640877/", color: "bg-blue-500" },
    { icon: SiInstagram, label: "Instagram", href: "https://www.instagram.com/alaineconstantino?igsh=dGZheTkxZnlnN3hh&utm_source=qr", color: "bg-pink-600" },
    { icon: SiFacebook, label: "Facebook", href: "https://www.facebook.com/alainenicole.constantino10", color: "bg-blue-800" },
    { icon: Phone, label: "Call", href: "tel:+639307720889", color: "bg-green-600" },
    { icon: ChevronUp, label: "Top", action: () => window.scrollTo({ top: 0, behavior: "smooth" }), color: "bg-gray-600" }
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Action buttons */}
      <div className={`flex flex-col space-y-3 mb-4 transition-all duration-300 ${isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        {actions.map((action, index) => (
          <Button
            key={index}
            size="icon"
            className={`${action.color} hover:scale-110 transform transition-all duration-200 shadow-lg animate-bounce-in`}
            style={{ animationDelay: `${index * 100}ms` }}
            onClick={action.action || (() => window.open(action.href, '_blank'))}
          >
            <action.icon className="h-5 w-5 text-white" />
          </Button>
        ))}
      </div>
      
      {/* Main FAB */}
      <Button
        size="icon"
        className={`w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-2xl transform transition-all duration-300 ${isExpanded ? 'rotate-45' : 'hover:scale-110 animate-pulse-glow'}`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
    </div>
  );
}