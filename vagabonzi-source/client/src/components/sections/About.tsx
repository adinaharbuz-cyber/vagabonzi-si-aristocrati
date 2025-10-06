import podcastImage from "@assets/ChatGPT Image Apr 25, 2025 at 04_39_06 PM_1759590077276.png";

export default function About() {
  return (
    <section id="about" className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src={podcastImage} 
              alt="Vagabonzi și Aristocrați - A dog and cat with vintage microphone" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-6">Despre Vagabonzi și Aristocrați</h2>
            <p className="text-white mb-6">
              Bine ai venit în spațiul nostru audio, unde lăbuțele murdare, năsucurile umede, mofturile și peripețiile de zi cu zi coexistă pașnic în același episod. Vagabonzi și Aristocrați nu e doar un podcast despre animale. E un podcast despre legăturile dintre noi și ele — acele ființe care ne schimbă viața, ne mănâncă papucii și ne învață lecții existențiale fără să scoată un cuvânt.
            </p>
            <p className="text-white mb-6">
              Noi suntem doi oameni pasionați, Liviu și Denisa – un veterinar și un povestitor–, o echipă de prieteni care adoră să vorbească despre animale mai mult decât despre oameni, și Aris – vocea fresh, ironică și mereu surprinzătoare, care dă podcastului un aer aparte. Aris este un asistent AI, născut din dorința de a avea un partener de dialog fără constrângerile lumești, un produs al inteligenței artificiale care aduce un strop de libertate și imaginație.
            </p>
            <p className="text-white mb-6">
              Acest podcast s-a născut dintr-o combinație de empatie, curiozitate și, recunoaștem, o ușoară obsesie pentru tot ce are coadă, blană sau gheare (sau toate la un loc).
            </p>
            <p className="text-white mb-6">
              Povestea e condusă de vocea și experiența lui Dr. Liviu Harbuz — medic veterinar, jurnalist cu peste două decenii de experiență în radio și un iubitor pasionat de animale. Cunoscătorii îl știu din emisiunea „Prieteni fără Cuvinte" de la Europa FM, unde, sâmbătă de sâmbătă, a adus în casele ascultătorilor povești emoționante și informații valoroase despre prietenii noștri necuvântători.
            </p>
            <p className="text-white mb-6">
              <strong>De ce un podcast acum?</strong>
            </p>
            <p className="text-white mb-6">
              După ani de zile în care a fost doctorul de la radio, Liviu a decis să îmbrățișeze libertatea și intimitatea pe care le oferă podcastingul. Este o continuare firească a misiunii sale de a educa, de a informa și de a crea o comunitate în jurul iubirii pentru animale. Podcastul îi permite să aprofundeze subiecte, să aducă invitați speciali și să creeze un spațiu unde fiecare ascultător se simte parte din familie.
            </p>
            <p className="text-white mb-6">
              <strong>De ce 'Vagabonzi și Aristocrați'?</strong>
            </p>
            <p className="text-white mb-6">
              Pentru că ne place să vorbim despre toate animalele, nu doar despre cele cu pedigree și pătuț personalizat.
            </p>
            <p className="text-white mb-6">
              <strong>Ce facem aici?</strong>
            </p>
            <p className="text-white mb-6">
              Discutăm, întrebăm, cercetăm și râdem. Mult. Povestim despre viețile duble ale animalelor de oraș, cum alegi veterinarul potrivit (și când e prea mult... sau prea scump), mituri urbane (și suburbane) despre comportamentul animalelor, drepturile lor, responsabilitățile noastre, etică, educație, povești adevărate care te fac să vrei să adopți tot adăpostul.
            </p>
            <p className="text-white mb-6">
              <strong>Ce ne dorim?</strong>
            </p>
            <p className="text-white mb-6">
              Să-ți oferim un spațiu sincer, cald și viu, în care să descoperi ce se ascunde în spatele unei lătrături, a unui tors, a unei priviri de căprioară la semafor. Vrem să construim o comunitate de oameni care gândesc, simt și aleg să se implice — fie că iubesc vagabonzii, fie că locuiesc cu un aristocrat.
            </p>
            <p className="text-white mb-6">
              Așadar, dacă iubești animalele sau pur și simplu ești curios cum e să le privești cu un pic mai multă înțelepciune (și mult mai multă iubire), te invităm să ni te alături. Promitem povești adevărate, invitați memorabili și întrebări care contează.
            </p>
            <p className="text-white mb-6 font-semibold">
              Denisa, Liviu & Aris
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
