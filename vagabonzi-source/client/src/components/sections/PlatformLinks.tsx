import { trackEvent } from "@/lib/analytics";

interface PlatformLink {
  name: string;
  icon: string;
  color: string;
  url: string;
}

export default function PlatformLinks() {
  const platforms: PlatformLink[] = [
    {
      name: "Spotify",
      icon: "fab fa-spotify",
      color: "text-[#1DB954]",
      url: "https://open.spotify.com/show/5T6KIn2aY1nXb8v8YV74q3"
    },
    {
      name: "YouTube",
      icon: "fab fa-youtube",
      color: "text-[#FF0000]",
      url: "https://www.youtube.com/@VagabonziSiAristocrati"
    },
    {
      name: "Apple Podcasts",
      icon: "fab fa-apple",
      color: "text-white",
      url: "#"
    },
    {
      name: "Amazon Music",
      icon: "fab fa-amazon",
      color: "text-[#FF9900]",
      url: "#"
    }
  ];
  
  const handlePlatformClick = (platform: string) => {
    trackEvent('platform_click', 'subscribe', platform);
  };
  
  return (
    <section id="subscribe" className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Ascultă-ne pe platforma ta preferată</h2>
          <p className="text-white max-w-2xl mx-auto">Abonează-te la podcastul nostru pe platforma preferată și nu rata niciun episod nou</p>
        </div>
        
        <div className="flex justify-center items-center gap-8 md:gap-12">
          {platforms.map((platform, index) => (
            <a 
              key={index}
              href={platform.url} 
              className="platform-btn transition-all hover:scale-110"
              onClick={() => handlePlatformClick(platform.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={platform.name}
            >
              <i className={`${platform.icon} text-5xl md:text-6xl ${platform.color}`}></i>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
