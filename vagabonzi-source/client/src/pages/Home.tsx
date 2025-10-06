import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import Hero from "@/components/sections/Hero";
import PlatformLinks from "@/components/sections/PlatformLinks";
import About from "@/components/sections/About";
import FolkloreStory from "@/components/sections/FolkloreStory";
import FeaturedEpisodes from "@/components/sections/FeaturedEpisodes";
import Newsletter from "@/components/sections/Newsletter";
import SocialMedia from "@/components/sections/SocialMedia";
import Contact from "@/components/sections/Contact";
import BackToTop from "@/components/BackToTop";
import { Helmet } from "react-helmet";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>The Podcast Name | Listen Now on Spotify, Apple Podcasts, and YouTube</title>
        <meta name="description" content="Join us as we explore fascinating topics and interview amazing guests. Subscribe now and never miss an episode of our engaging conversations." />
      </Helmet>

      <Header />
      
      <main>
        <Hero />
        <PlatformLinks />
        <SocialMedia />
        <Newsletter />
        <About />
        <FolkloreStory />
        <FeaturedEpisodes />
        <Contact />
      </main>
      
      <Footer />
      <BackToTop />
    </>
  );
}
