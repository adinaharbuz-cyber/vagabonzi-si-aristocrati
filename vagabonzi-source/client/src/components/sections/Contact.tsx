import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { trackEvent } from "@/lib/analytics";
import type { Contact } from "@/types/podcast";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Contact>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });
  
  const onSubmit = async (data: Contact) => {
    setIsSubmitting(true);
    
    try {
      await apiRequest('POST', '/api/contact', data);
      
      toast({
        title: "Success!",
        description: "Your message has been sent. We'll get back to you soon.",
      });
      
      // Track successful contact form submission
      trackEvent('contact_form_submit', 'contact');
      
      reset();
    } catch (error) {
      console.error("Contact form error:", error);
      
      toast({
        variant: "destructive",
        title: "Message not sent",
        description: "There was a problem sending your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <section id="contact" className="py-16 bg-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Contactează-ne</h2>
          <p className="text-white max-w-2xl mx-auto">Ai o întrebare sau vrei să sugerezi un subiect? Ne-ar face plăcere să auzim de la tine!</p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="contact-name" className="block text-white mb-2">Nume*</Label>
                <Input 
                  id="contact-name" 
                  placeholder="Numele tău"
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="contact-email" className="block text-white mb-2">Email*</Label>
                <Input 
                  id="contact-email" 
                  type="email"
                  placeholder="Adresa ta de email"
                  className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div>
              <Label htmlFor="contact-subject" className="block text-white mb-2">Subiect*</Label>
              <Input 
                id="contact-subject" 
                placeholder="Subiectul mesajului"
                className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                {...register("subject")}
              />
              {errors.subject && (
                <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="contact-message" className="block text-white mb-2">Mesaj*</Label>
              <Textarea 
                id="contact-message" 
                rows={5}
                placeholder="Mesajul tău"
                className="w-full px-4 py-3 border border-light-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
              )}
            </div>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="gradient-bg text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all"
            >
              {isSubmitting ? "Se trimite..." : "Trimite Mesajul"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
