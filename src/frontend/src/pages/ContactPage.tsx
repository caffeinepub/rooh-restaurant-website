import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { useMetaTags } from "@/hooks/useMetaTags";
import { CheckCircle, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  useMetaTags({
    title: "Contact Us",
    description:
      "Get in touch with ROOH Restaurant at VIBE Hotel Orchard, Singapore. We'd love to hear from you.",
  });

  const { actor } = useActor();
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    if (!form.name || !form.email || !form.subject || !form.message) {
      setError("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await actor.createContactMessage(
        form.name,
        form.email,
        form.subject,
        form.message,
      );
      setSubmitted(true);
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#111315]">
      {/* Hero */}
      <section
        className="relative min-h-[40vh] flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="contact.section"
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 px-4 animate-fade-in">
          <p className="section-label mb-4">GET IN TOUCH</p>
          <h1 className="section-heading text-5xl lg:text-6xl mb-4">
            Contact Us
          </h1>
          <p className="text-white/60">We&apos;d love to hear from you</p>
        </div>
      </section>

      <section className="py-16 px-4" data-ocid="contact.section">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2
                className="font-display font-bold text-2xl uppercase tracking-wide mb-8"
                style={{ color: "#C9A84C" }}
              >
                Send Us a Message
              </h2>

              {submitted ? (
                <div
                  className="py-12 text-center"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle
                    className="w-16 h-16 mx-auto mb-4"
                    style={{ color: "#C9A84C" }}
                  />
                  <h3
                    className="font-display font-bold text-2xl uppercase tracking-wide mb-3"
                    style={{ color: "#C9A84C" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-white/70">
                    Thank you, {form.name}. We&apos;ll respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="btn-gold mt-6"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    data-ocid="contact.primary_button"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.panel"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                        Full Name *
                      </Label>
                      <Input
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="bg-[#1A1D1F] border-white/20 text-white"
                        placeholder="Your name"
                        required
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                        Email Address *
                      </Label>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="bg-[#1A1D1F] border-white/20 text-white"
                        placeholder="your@email.com"
                        required
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                      Subject *
                    </Label>
                    <Input
                      value={form.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      className="bg-[#1A1D1F] border-white/20 text-white"
                      placeholder="How can we help?"
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                      Message *
                    </Label>
                    <Textarea
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      className="bg-[#1A1D1F] border-white/20 text-white resize-none"
                      placeholder="Tell us more..."
                      rows={6}
                      required
                      data-ocid="contact.textarea"
                    />
                  </div>
                  {error && (
                    <p
                      className="text-red-400 text-sm"
                      data-ocid="contact.error_state"
                    >
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting || !actor}
                    className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    data-ocid="contact.submit_button"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Map placeholder */}
              <div className="relative h-64 bg-[#1A1D1F] border border-white/10 flex items-center justify-center overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: 0.2,
                  }}
                />
                <div className="relative z-10 text-center">
                  <MapPin
                    className="w-10 h-10 mx-auto mb-3"
                    style={{ color: "#C9A84C" }}
                  />
                  <p className="text-white/80 font-semibold mb-1">
                    VIBE Hotel Orchard
                  </p>
                  <p className="text-white/50 text-sm">
                    550 Orchard Road, Singapore 238826
                  </p>
                  <a
                    href="https://maps.google.com/?q=550+Orchard+Road+Singapore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold mt-4 text-xs inline-flex"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>

              {/* Contact details */}
              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <MapPin
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    style={{ color: "#C9A84C" }}
                  />
                  <div>
                    <p className="text-white/80 font-semibold text-sm mb-1">
                      Address
                    </p>
                    <p className="text-white/60 text-sm">
                      VIBE Hotel Orchard, 550 Orchard Road, Singapore 238826
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Phone
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    style={{ color: "#C9A84C" }}
                  />
                  <div>
                    <p className="text-white/80 font-semibold text-sm mb-1">
                      Phone
                    </p>
                    <a
                      href="tel:+6560000000"
                      className="text-white/60 text-sm hover:text-primary"
                    >
                      +65 6000 0000
                    </a>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Mail
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    style={{ color: "#C9A84C" }}
                  />
                  <div>
                    <p className="text-white/80 font-semibold text-sm mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:info@rooh.sg"
                      className="text-white/60 text-sm hover:text-primary"
                    >
                      info@rooh.sg
                    </a>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Clock
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    style={{ color: "#C9A84C" }}
                  />
                  <div>
                    <p className="text-white/80 font-semibold text-sm mb-1">
                      Opening Hours
                    </p>
                    <div className="space-y-1 text-white/60 text-sm">
                      <p>Mon – Fri: 7:00 AM – 10:00 PM</p>
                      <p>Sat – Sun: 7:00 AM – 10:00 PM</p>
                      <p>Public Holidays: 8:00 AM – 9:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
