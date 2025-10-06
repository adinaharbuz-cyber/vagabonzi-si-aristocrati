import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import podcastLogo from "../../assets/podcast-logo.png";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  const navigateTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    
    if (isMobile) {
      setMobileMenuOpen(false);
    }
  };
  
  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-sm ${isScrolled ? 'shadow-sm' : ''} transition-all duration-300`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <span className="text-primary text-xl font-heading font-bold">
            VAGABONZI <span className="text-accent">ȘI ARISTOCRAȚI</span>
          </span>
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-dark p-2"
          aria-label="Menu"
          onClick={toggleMobileMenu}
        >
          <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
        </button>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <button 
            onClick={() => navigateTo('about')} 
            className="text-dark-light hover:text-accent transition-colors"
          >
            Despre
          </button>
          <button 
            onClick={() => navigateTo('episodes')} 
            className="text-dark-light hover:text-accent transition-colors"
          >
            Episoade
          </button>
          <button 
            onClick={() => navigateTo('subscribe')} 
            className="text-dark-light hover:text-accent transition-colors"
          >
            Abonează-te
          </button>
          <button 
            onClick={() => navigateTo('newsletter')} 
            className="text-dark-light hover:text-accent transition-colors"
          >
            Newsletter
          </button>
          <button 
            onClick={() => navigateTo('contact')} 
            className="text-dark-light hover:text-accent transition-colors"
          >
            Contact
          </button>
        </nav>
        
        {/* CTA Button */}
        <Button 
          onClick={() => navigateTo('subscribe')}
          className="hidden lg:block gradient-bg text-white px-5 py-2 rounded-full hover:shadow-lg transition-all"
        >
          Ascultă acum
        </Button>
      </div>
      
      {/* Mobile Navigation */}
      <nav className={`lg:hidden ${mobileMenuOpen ? 'block' : 'hidden'} bg-white border-t absolute w-full left-0 py-4 shadow-md`}>
        <div className="container mx-auto px-4 flex flex-col space-y-4">
          <button 
            onClick={() => navigateTo('about')} 
            className="text-dark-light hover:text-accent transition-colors py-2 text-left"
          >
            Despre
          </button>
          <button 
            onClick={() => navigateTo('episodes')} 
            className="text-dark-light hover:text-accent transition-colors py-2 text-left"
          >
            Episoade
          </button>
          <button 
            onClick={() => navigateTo('subscribe')} 
            className="text-dark-light hover:text-accent transition-colors py-2 text-left"
          >
            Abonează-te
          </button>
          <button 
            onClick={() => navigateTo('newsletter')} 
            className="text-dark-light hover:text-accent transition-colors py-2 text-left"
          >
            Newsletter
          </button>
          <button 
            onClick={() => navigateTo('contact')} 
            className="text-dark-light hover:text-accent transition-colors py-2 text-left"
          >
            Contact
          </button>
          <Button 
            onClick={() => navigateTo('subscribe')}
            className="gradient-bg text-white px-5 py-2 rounded-full font-medium text-center hover:shadow-lg transition-all w-full"
          >
            Ascultă acum
          </Button>
        </div>
      </nav>
    </header>
  );
}
