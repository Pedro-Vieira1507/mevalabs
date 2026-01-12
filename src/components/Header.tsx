import { Button } from "@/components/ui/button";
import { Download, Menu } from "lucide-react";
import { useState } from "react";

// Link direto para download gerado a partir do seu ID do Google Drive
const DOWNLOAD_LINK = "/MEVALABS CATALOGUE 2025.pdf";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <span className="text-2xl font-normal tracking-tight">
            <span className="text-primary font-medium">meva</span>
            <span className="text-primary/70 text-lg align-super ml-0.5">labs</span>
          </span>
        </div>
        
        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection("produtos")}
            className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection("sobre")}
            className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            About us
          </button>
          <button 
            onClick={() => scrollToSection("contato")}
            className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
          >
            Contact
          </button>
        </nav>

        {/* Desktop Download Button */}
        <a 
          href={DOWNLOAD_LINK} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hidden sm:flex text-decoration-none"
        >
          <Button className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Catalog
          </Button>
        </a>
        
        {/* Mobile Menu Button */}
        <button 
          className="sm:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="h-6 w-6 text-foreground" />
        </button>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-background border-t border-border px-6 py-4 space-y-4">
          <button 
            onClick={() => scrollToSection("produtos")}
            className="block w-full text-left text-foreground/80 hover:text-primary transition-colors text-sm font-medium py-2"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection("sobre")}
            className="block w-full text-left text-foreground/80 hover:text-primary transition-colors text-sm font-medium py-2"
          >
            About us
          </button>
          <button 
            onClick={() => scrollToSection("contato")}
            className="block w-full text-left text-foreground/80 hover:text-primary transition-colors text-sm font-medium py-2"
          >
            Contact
          </button>
          
          {/* Mobile Download Button */}
          <a 
            href={DOWNLOAD_LINK} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full"
          >
            <Button className="w-full flex items-center justify-center gap-2">
              <Download className="h-4 w-4" />
              Download Catalog
            </Button>
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;