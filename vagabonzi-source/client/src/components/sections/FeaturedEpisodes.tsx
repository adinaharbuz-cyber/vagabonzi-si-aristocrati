import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import type { Episode } from "@/types/podcast";

export default function FeaturedEpisodes() {
  const episodes: Episode[] = [
    {
      id: 1,
      title: "În curând",
      description: "We talk with entrepreneur Sarah Johnson about how her biggest failures led to her greatest successes.",
      imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450",
      duration: "45 mins",
      episodeNumber: 42
    },
    {
      id: 2,
      title: "În curând",
      description: "Tech expert Dr. James Lee explains how AI will transform our daily lives in the next decade.",
      imageUrl: "https://images.unsplash.com/photo-1519638399535-1b036603ac77?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450",
      duration: "52 mins",
      episodeNumber: 38
    },
    {
      id: 3,
      title: "În curând",
      description: "Wellness coach Michelle Patel shares practical mindfulness techniques for our busy lives.",
      imageUrl: "https://images.unsplash.com/photo-1593697821028-7cc59cfd7399?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450",
      duration: "38 mins",
      episodeNumber: 45
    }
  ];
  
  const handleEpisodeClick = (episodeId: number, episodeNumber: number) => {
    trackEvent('episode_click', 'featured_episodes', `Episode ${episodeNumber}`, episodeId);
  };
  
  return (
    <section id="episodes" className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Aris lucrează la o listă demnă de vagabonzi și aristocrați.</h2>
          <p className="text-white max-w-2xl mx-auto">Ai puțină răbdare, merită.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {episodes.map((episode) => (
            <div key={episode.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all">
              <img 
                src={episode.imageUrl}
                alt={episode.title} 
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  Urmează
                </span>
                <h3 className="mt-3 text-lg font-bold mb-2">{episode.title}</h3>
                <p className="text-white text-sm mb-3">{episode.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white">
                    <i className="far fa-clock mr-1"></i> {episode.duration}
                  </span>
                  <a 
                    href="#" 
                    className="text-primary font-medium hover:underline"
                    onClick={() => handleEpisodeClick(episode.id, episode.episodeNumber)}
                  >
                    ...
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            className="gradient-bg text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all"
            onClick={() => trackEvent('view_all_episodes', 'featured_episodes')}
          >
            View All Episodes
          </Button>
        </div>
      </div>
    </section>
  );
}
