import { Phone, Mail, MapPin } from "lucide-react";
import logo from "../assets/SB_Logo.png";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why Us" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-100 border-t border-dark-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <img
              src={logo}
              alt="SB Construction Solutions LLC"
              className="h-10 w-auto mb-4"
            />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Professional garage door solutions and construction services
              across New York City & Long Island.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="text-gray-400 text-sm hover:text-gold transition-colors duration-200 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+16463129557"
                className="flex items-center gap-2 text-gray-400 text-sm hover:text-gold transition-colors duration-200"
              >
                <Phone size={16} className="text-gold flex-shrink-0" />
                (646) 312-9557
              </a>
              <a
                href="mailto:Shakedbarak12@gmail.com"
                className="flex items-center gap-2 text-gray-400 text-sm hover:text-gold transition-colors duration-200"
              >
                <Mail size={16} className="text-gold flex-shrink-0" />
                Shakedbarak12@gmail.com
              </a>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <MapPin size={16} className="text-gold flex-shrink-0" />
                235 E 39th St, NY, NY 10016
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-dark-300 mt-10 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2025 SB Construction Solutions LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
