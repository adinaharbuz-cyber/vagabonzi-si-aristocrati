import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import coinVideo from "@assets/dog-speaking-video.mp4";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      // Track navigation event
      trackEvent("navigation", "hero", id);
    }
  };

  return (
    <section className="bg-muted text-foreground py-16 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-heading font-bold leading-tight mb-4">
              Locul unde <span className="text-accent">latră</span> adevărul și{" "}
              <span className="text-accent">toarce</span> empatia
            </h1>
            <p className="text-lg lg:text-xl mb-8 text-light-gray">
              Fii parte din povestea dintre vagabonzi și aristocrați
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                onClick={() => scrollToSection("subscribe")}
                className="gradient-bg text-white px-12 py-4 text-lg rounded-full font-medium hover:shadow-lg transition-all"
              >
                Ascultă acum
              </Button>
              <Button
                onClick={() => scrollToSection("newsletter")}
                variant="outline"
                className="bg-transparent border-2 border-accent text-white px-12 py-4 text-lg rounded-full font-medium hover:bg-accent hover:text-dark hover:shadow-lg transition-all"
              >
                Intră în haită!
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="bg-black rounded-full shadow-2xl overflow-hidden w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              <video
                ref={videoRef}
                loop
                playsInline
                preload="metadata"
                onClick={handleVideoClick}
                className="w-full h-full object-cover rounded-full cursor-pointer"
                title="Vagabonzi și Aristocrați Logo"
                style={{
                  filter: "none",
                  transform: "scale(1.05)",
                  minWidth: "105%",
                  minHeight: "105%",
                }}
              >
                <source src={coinVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Play / Pause Button Overlay */}
              <div
                className="absolute flex items-center justify-center bg-accent/90 hover:bg-accent rounded-full p-3 shadow-2xl transition-all hover:scale-110 cursor-pointer"
                onClick={handleVideoClick}
              >
                {isPlaying ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10 9v6m4-6v6"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-white ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 3l14 9-14 9V3z" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}