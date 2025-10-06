export default function FolkloreStory() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-gold rounded-full"></div>
        <div className="absolute top-40 right-20 w-20 h-20 border border-gold rotate-45"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border-2 border-gold rounded-full"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 border border-gold rotate-12"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Povestea <span className="text-accent">Vagabonzilor</span> și <span className="text-accent">Aristocraților</span>
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Din adâncurile tradițiilor românești se nasc povești care transcend timpul
            </p>
          </div>

          {/* Story content */}
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="bg-black/20 backdrop-blur-sm rounded-lg p-8 border border-accent/20">
                <h3 className="text-2xl font-bold mb-4 text-accent">Vagabonzii</h3>
                <p className="text-gray-200 leading-relaxed">
                  Vagabonzii sunt spiritele libere — câini comunitari, pisici rătăcitoare, viețuitoare sălbatice care apar când te aștepți mai puțin, dar îți ajung direct la suflet. Sunt cei care ne amintesc că dragostea nu vine întotdeauna în lesă și cu carnet de sănătate.
                </p>
              </div>

              <div className="bg-black/20 backdrop-blur-sm rounded-lg p-8 border border-accent/20">
                <h3 className="text-2xl font-bold mb-4 text-accent">Aristocrații</h3>
                <p className="text-gray-200 leading-relaxed">
                  Aristocrații sunt, evident, lorzii și contesele din viețile noastre: căței care au meniuri personalizate, pisici cu atitudine de CEO, papagali care știu să înjure cu grație. Sunt animalele care trăiesc ca-n povești, înconjurate de iubire, perne moi și program de somn reglat după Netflix.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom quote */}
          <div className="mt-16 text-center">
            <blockquote className="text-2xl lg:text-3xl font-light italic text-accent/90 max-w-4xl mx-auto">
              "În fiecare vagabond se ascunde un aristocrat, în fiecare aristocrat bate inima unui vagabond"
            </blockquote>
            <div className="mt-4 flex justify-center items-center space-x-4">
              <div className="w-8 h-px bg-accent"></div>
              <span className="text-gray-400">Vagabonzi și Aristocrați</span>
              <div className="w-8 h-px bg-accent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}