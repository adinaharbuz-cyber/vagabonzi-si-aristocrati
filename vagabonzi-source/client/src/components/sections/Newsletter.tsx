import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { trackEvent } from "@/lib/analytics";
import type { Newsletter } from "@/types/podcast";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().optional(),
  pets: z.string().optional(),
  consent: z.boolean().refine(val => val === true, {
    message: "You must agree to receive emails",
  }),
});

export default function NewsletterSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<Newsletter>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
      name: "",
      pets: "",
      consent: false,
    },
  });
  
  const onSubmit = async (data: Newsletter) => {
    setIsSubmitting(true);
    
    try {
      await apiRequest('POST', '/api/newsletter', data);
      
      toast({
        title: "Success!",
        description: "You have been subscribed to our newsletter.",
      });
      
      // Track successful newsletter signup
      trackEvent('newsletter_signup', 'newsletter');
      
      reset();
    } catch (error) {
      console.error("Newsletter error:", error);
      
      toast({
        variant: "destructive",
        title: "Subscription failed",
        description: "There was a problem subscribing you to the newsletter. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <section id="newsletter" className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white p-8 lg:p-12 rounded-2xl shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-6">Aris zice că e mai ușor să te abonezi decât să înțelegi un câine aristocrat.</h2>
              <p className="text-dark-light mb-6">
                Fii parte din conversațiile noastre, înainte ca ele să devină virale
              </p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="block text-dark-light mb-2">Adresa de Email*</Label>
                  <Input 
                    id="email" 
                    type="email"
                    placeholder="tu@exemplu.ro"
                    className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="name" className="block text-dark-light mb-2">Prenume</Label>
                  <Input 
                    id="name" 
                    type="text"
                    placeholder="Prenumele tău"
                    className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    {...register("name")}
                  />
                </div>
                <div>
                  <Label htmlFor="pets" className="block text-dark-light mb-2">Vagabonzii și aristocrații din viața ta</Label>
                  <Input 
                    id="pets" 
                    type="text"
                    placeholder="Numele patrupedului / patrupezilor"
                    className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    {...register("pets")}
                  />
                </div>
                <div className="flex items-start">
                  <div className="flex items-start space-x-2">
                    <Controller
                      name="consent"
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          id="consent"
                          checked={field.value}
                          onCheckedChange={(checked) => field.onChange(checked === true)}
                        />
                      )}
                    />
                    <Label 
                      htmlFor="consent" 
                      className="text-sm text-dark-light font-normal"
                    >
                      Sunt de acord să primesc email-uri de la Vagabonzi și Aristocrați. Aris te va ține la curent (cu moderație). Te poți dezabona oricând.
                    </Label>
                  </div>
                </div>
                {errors.consent && (
                  <p className="text-red-500 text-sm">{errors.consent.message}</p>
                )}
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full gradient-bg text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  {isSubmitting ? "Se procesează..." : "Hai în haită!"}
                </Button>
              </form>
            </div>
            <div className="hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1603796846097-bee99e4a601f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=700" 
                alt="Professional podcast recording setup" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
