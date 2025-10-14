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
  email: z.string().email("Te rugăm introdu un email valid"),
  name: z.string().optional(),
  pets: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Trebuie să îți dai acordul pentru a primi emailuri",
  }),
});

export default function NewsletterSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Newsletter>({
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
      await apiRequest("POST", "/api/newsletter", data);

      toast({
        title: "Mulțumim!",
        description: "Bine ai venit printre Vagabonzi și Aristocrați!",
      });

      trackEvent("newsletter_signup", "newsletter");
      reset();
    } catch (error) {
      console.error("Newsletter error:", error);
      toast({
        variant: "destructive",
        title: "Ceva nu a mers bine",
        description:
          "A apărut o problemă la abonarea ta la newsletter. Te rugăm să încerci din nou.",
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
            {/* Left: form */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-6">
                Hai în haită
              </h2>
              <p className="text-dark-light mb-6">
                Fii parte din conversațiile noastre, înainte ca ele să devină
                virale.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Email */}
                <div>
                  <Label htmlFor="email" className="block text-dark-light mb-2">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@exemplu.ro"
                    className="w-full px-4 py-3 border border-light-gray rounded-lg"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Name */}
                <div>
                  <Label htmlFor="name" className="block text-dark-light mb-2">
                    Prenumele tău
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Prenumele tău"
                    className="w-full px-4 py-3 border border-light-gray rounded-lg"
                    {...register("name")}
                  />
                </div>

                {/* Pets */}
                <div>
                  <Label htmlFor="pets" className="block text-dark-light mb-2">
                    Numele patrupedului / patrupedelor
                  </Label>
                  <Input
                    id="pets"
                    type="text"
                    placeholder="Numele patrupedului / patrupedelor"
                    className="w-full px-4 py-3 border border-light-gray rounded-lg"
                    {...register("pets")}
                  />
                </div>

                {/* Consent */}
                <div className="flex items-start">
                  <Controller
                    name="consent"
                    control={control}
                    render={({ field }) => (
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="consent"
                          checked={!!field.value}
                          onCheckedChange={(checked) =>
                            field.onChange(!!checked)
                          }
                        />
                        <Label
                          htmlFor="consent"
                          className="text-sm text-dark-light font-normal"
                        >
                          Sunt de acord să primesc noutăți despre episoade,
                          invitați și proiecte.
                        </Label>
                      </div>
                    )}
                  />
                </div>
                {errors.consent && (
                  <p className="text-red-500 text-sm">
                    {errors.consent.message}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-bg text-white px-6 py-3 rounded-lg"
                >
                  {isSubmitting ? "Se procesează..." : "Hai în haită!"}
                </Button>
              </form>
            </div>

            {/* Right: image */}
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1603796846097-bee99e4a60b6?q=80&w=1600&auto=format&fit=crop"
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
