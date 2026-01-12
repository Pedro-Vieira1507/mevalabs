import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contato" className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Column */}
          <div>
            <h3 className="text-xl font-medium mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-foreground/70" />
                <a href="mailto:info@mevalabs.com" className="hover:underline">
                  info@mevalabs.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-foreground/70" />
                <a href="tel:+4553646140" className="hover:underline">
                  +45 5364 6140
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-foreground/70 mt-0.5" />
                <span>
                  Hedelundhegnet 10<br />
                  DK-5270 Odense N, Denmark
                </span>
              </li>
            </ul>
          </div>
          
          {/* Legal Column */}
          <div>
            <h3 className="text-xl font-medium mb-6">Impressum & Legal</h3>
            <ul className="space-y-2 text-primary-foreground/90 text-sm">
              <li>
                <strong>Company Name:</strong> Mevalabs (Medicon Valley Lab Products Aps)
              </li>
              <li>
                <strong>VAT Number:</strong> DK 40040161
              </li>
              <li>
                <strong>Director:</strong> Jan Littau
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright Notice */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-xs text-primary-foreground/60 max-w-2xl mx-auto leading-relaxed">
            All content on this website is the property of Mevalabs ApS and is protected by copyright law. Please see our Privacy Policy for information on how we protect your personal data.
          </p>
          <p className="text-xs text-primary-foreground/40 mt-4">
            © {new Date().getFullYear()} Mevalabs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
