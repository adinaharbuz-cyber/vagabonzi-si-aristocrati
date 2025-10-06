import type { Testimonial } from "@/types/podcast";

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      text: "This podcast has become my weekly ritual. The depth of topics and quality of guests is outstanding. I've learned so much!",
      name: "John Doe",
      since: "Listener since 2021",
      initials: "JD",
      colorClass: "bg-primary/20 text-primary"
    },
    {
      id: 2,
      text: "The host has a unique ability to ask the questions I'm thinking. The conversations are always engaging and thought-provoking.",
      name: "Sarah Miller",
      since: "Listener since 2022",
      initials: "SM",
      colorClass: "bg-secondary/20 text-secondary"
    },
    {
      id: 3,
      text: "I've recommended this podcast to all my friends. The production quality is excellent and the content is always fresh and relevant.",
      name: "Robert Johnson",
      since: "Listener since 2020",
      initials: "RJ",
      colorClass: "bg-accent/20 text-accent"
    }
  ];
  
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Ce Spun Ascultătorii Noștri</h2>
          <p className="text-dark-light max-w-2xl mx-auto">Feedback-ul primit de la comunitatea noastră de ascultători fideli</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-accent"></i>
                ))}
              </div>
              <p className="text-dark-light italic mb-6">
                "{testimonial.text}"
              </p>
              <div className="flex items-center">
                <div className={`w-12 h-12 ${testimonial.colorClass} rounded-full flex items-center justify-center font-bold mr-4`}>
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-dark-light">{testimonial.since}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
