import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  eventType: z.string().min(1, "Please select an event type"),
  eventDate: z.string().min(1, "Please provide an approximate date"),
  guestCount: z.string().min(1, "Please provide an approximate guest count"),
  venue: z.string().optional(),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Please tell us a little more about your event"),
});

type FormValues = z.infer<typeof schema>;

interface QuoteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber: string;
}

export default function QuoteDialog({ isOpen, onClose, whatsappNumber }: QuoteDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappMessage, setWhatsappMessage] = useState("");

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventType: "",
      eventDate: "",
      guestCount: "",
      venue: "",
      budget: "",
      message: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    // Build a WhatsApp message with the quote details
    const msg = [
      `Hello Thea! I'd like to request a quote for my event.`,
      ``,
      `*Name:* ${values.name}`,
      `*Email:* ${values.email}`,
      `*Phone:* ${values.phone}`,
      `*Event Type:* ${values.eventType}`,
      `*Event Date:* ${values.eventDate}`,
      `*Guest Count:* ${values.guestCount}`,
      values.venue ? `*Venue:* ${values.venue}` : null,
      `*Budget:* ${values.budget}`,
      ``,
      `*Additional Details:*`,
      values.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    setWhatsappMessage(encodeURIComponent(msg));
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, "_blank");
    handleClose();
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      form.reset();
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative bg-card border border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-card border-b border-border px-8 py-6 flex items-center justify-between z-10">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>
                  Free Consultation
                </p>
                <h2 className="text-3xl font-light italic text-foreground mt-1">Request a Quote</h2>
              </div>
              <button
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer p-1"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-8 py-8">
              {!submitted ? (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Personal Details */}
                    <div>
                      <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>
                        Your Details
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Nomsa Dlamini" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Email Address</FormLabel>
                              <FormControl>
                                <Input placeholder="nomsa@example.com" type="email" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem className="sm:col-span-2">
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="+27 71 000 0000" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <div className="w-full h-[1px] bg-border" />

                    {/* Event Details */}
                    <div>
                      <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>
                        Event Details
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="eventType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Event Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select event type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Wedding">Wedding</SelectItem>
                                  <SelectItem value="Tombstone Unveiling">Tombstone Unveiling</SelectItem>
                                  <SelectItem value="Birthday Celebration">Birthday Celebration</SelectItem>
                                  <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="eventDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Approximate Date</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. March 2025" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="guestCount"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Number of Guests</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select guest count" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Under 50">Under 50</SelectItem>
                                  <SelectItem value="50 – 100">50 – 100</SelectItem>
                                  <SelectItem value="100 – 200">100 – 200</SelectItem>
                                  <SelectItem value="200 – 300">200 – 300</SelectItem>
                                  <SelectItem value="300+">300+</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="budget"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Budget Range</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select budget range" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Under R15 000">Under R15 000</SelectItem>
                                  <SelectItem value="R15 000 – R30 000">R15 000 – R30 000</SelectItem>
                                  <SelectItem value="R30 000 – R50 000">R30 000 – R50 000</SelectItem>
                                  <SelectItem value="R50 000 – R100 000">R50 000 – R100 000</SelectItem>
                                  <SelectItem value="R100 000+">R100 000+</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="venue"
                          render={({ field }) => (
                            <FormItem className="sm:col-span-2">
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Venue (optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. Johannesburg, or a specific venue name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem className="sm:col-span-2">
                              <FormLabel className="text-xs tracking-widest uppercase" style={{ fontFamily: "'Lato', sans-serif" }}>Tell Us More</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Share your vision, theme ideas, or any special requirements..."
                                  className="resize-none min-h-[100px]"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full py-6 text-sm tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
                      style={{ fontFamily: "'Lato', sans-serif", borderRadius: 0 }}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit Quote Request
                    </Button>
                  </form>
                </Form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h3 className="text-3xl font-light italic text-foreground mb-3">Thank You!</h3>
                  <p className="text-muted-foreground mb-2 leading-relaxed" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
                    Your quote request is ready. Click below to send it directly to Thea on WhatsApp.
                  </p>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground mb-8" style={{ fontFamily: "'Lato', sans-serif" }}>
                    Thea typically responds within a few hours
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={handleWhatsApp}
                      className="bg-[#25D366] text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-[#1da851] transition-all cursor-pointer flex items-center justify-center gap-2"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      Send via WhatsApp
                    </button>
                    <button
                      onClick={handleClose}
                      className="border border-border text-muted-foreground px-10 py-4 text-sm tracking-widest uppercase hover:border-foreground hover:text-foreground transition-all cursor-pointer"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
