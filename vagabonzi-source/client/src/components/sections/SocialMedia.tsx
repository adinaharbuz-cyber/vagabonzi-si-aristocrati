import { trackEvent } from "@/lib/analytics";

interface SocialLink {
  name: string;
  icon: string;
  color: string;
  url: string;
}

export default function SocialMedia() {
  const socialLinks: SocialLink[] = [
    {
      name: "YouTube",
      icon: "fab fa-youtube",
      color: "text-white",
      url: "https://www.youtube.com/@VagabonziSiAristocrati"
    },
    {
      name: "TikTok",
      icon: "fab fa-tiktok",
      color: "text-white",
      url: "https://www.tiktok.com/@vagabonzisiaristocrati?_t=ZN-90GfH19fsko&_r=1"
    },
    {
      name: "Instagram",
      icon: "fab fa-instagram",
      color: "text-white",
      url: "https://www.instagram.com/vagabonzisiaristocrati?igsh=eXJhMTd1czRwMDdk&utm_source=qr"
    },
    {
      name: "Facebook",
      icon: "fab fa-facebook",
      color: "text-white",
      url: "https://www.facebook.com/VagabonziSiAristocrati/"
    },
    {
      name: "X",
      icon: "fa-brands fa-x-twitter",
      color: "text-white",
      url: "https://x.com/VagsAristocrats"
    },
    {
      name: "LinkedIn",
      icon: "fab fa-linkedin",
      color: "text-white",
      url: "https://www.linkedin.com/in/vagabonzisiaristocrati"
    }
  ];
  
  const handleSocialClick = (network: string) => {
    trackEvent('social_click', 'social_media', network);
  };
  
  return (
    <section className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Urmărește-ne</h2>
          <p className="text-white max-w-2xl mx-auto">Aris zice că pe rețele se întâmplă și tot ce nu apucăm să spunem la microfon. Ne vedem acolo?</p>
        </div>
        
        <div className="flex justify-center gap-8">
          {socialLinks.map((social, index) => (
            <a 
              key={index}
              href={social.url} 
              className="platform-btn transition-transform hover:scale-110"
              onClick={() => handleSocialClick(social.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={`${social.icon} text-3xl ${social.color}`}></i>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
