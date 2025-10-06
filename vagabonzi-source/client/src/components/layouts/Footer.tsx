import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-6">Vagabonzi și Aristocrați</h3>
            <p className="text-light-gray mb-6">
              Un podcast săptămânal captivant cu invitați fascinanți și discuții interesante. Ascultă, învață și lasă-te inspirat.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.youtube.com/@VagabonziSiAristocrati" className="text-light hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://www.tiktok.com/@vagabonzisiaristocrati?_t=ZN-90GfH19fsko&_r=1" className="text-light hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-tiktok"></i>
              </a>
              <a href="https://www.instagram.com/vagabonzisiaristocrati?igsh=eXJhMTd1czRwMDdk&utm_source=qr" className="text-light hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.facebook.com/VagabonziSiAristocrati/" className="text-light hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="https://x.com/VagsAristocrats" className="text-light hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a href="https://www.linkedin.com/in/vagabonzisiaristocrati" className="text-light hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6">Link-uri Rapide</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="text-light-gray hover:text-accent transition-colors"
                >
                  Despre
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('episodes')} 
                  className="text-light-gray hover:text-accent transition-colors"
                >
                  Episoade
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('subscribe')} 
                  className="text-light-gray hover:text-accent transition-colors"
                >
                  Abonează-te
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('newsletter')} 
                  className="text-light-gray hover:text-accent transition-colors"
                >
                  Newsletter
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="text-light-gray hover:text-accent transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6">Ascultă pe</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-light-gray hover:text-accent transition-colors">Spotify</a></li>
              <li><a href="#" className="text-light-gray hover:text-accent transition-colors">YouTube</a></li>
              <li><a href="#" className="text-light-gray hover:text-accent transition-colors">Apple Podcasts</a></li>
              <li><a href="#" className="text-light-gray hover:text-accent transition-colors">Amazon Music</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-6">Contactează-ne</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="fas fa-envelope text-accent mt-1 mr-3"></i>
                <span className="text-white">aris@vagabonzisiaristocrati.ro</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="border-dark-light mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-light-gray text-sm mb-4 md:mb-0">
            &copy; {currentYear} Vagabonzi și Aristocrați. Toate drepturile rezervate.
          </p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="text-light-gray text-sm hover:text-accent transition-colors">Politica de Confidențialitate</Link>
            <Link href="/terms" className="text-light-gray text-sm hover:text-accent transition-colors">Termeni și Condiții</Link>
            <Link href="/cookies" className="text-light-gray text-sm hover:text-accent transition-colors">Politica de Cookie-uri</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
