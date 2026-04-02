import type { EventOffering } from "@/backend";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { useMetaTags } from "@/hooks/useMetaTags";
import { useEventOfferings } from "@/hooks/useQueries";
import { Check, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";

const FALLBACK_OFFERINGS: EventOffering[] = [
  {
    id: 1n,
    title: "Hi-Tea Offerings",
    description:
      "Elegant tea-time spreads perfect for casual gatherings, bridal showers, and intimate celebrations. Features freshly baked pastries, finger sandwiches, and fine teas.",
    features: [
      "Freshly Baked Pastries",
      "Premium Finger Sandwiches",
      "Selection of Fine Teas",
      "Minimum 10 Guests",
      "Elegant Table Setup Included",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    createdAt: 0n,
  },
  {
    id: 2n,
    title: "Cocktail Canapés",
    description:
      "Bite-sized gourmet canapés perfect for cocktail parties, product launches, and social events. A sophisticated selection of cold and warm bite-sized delights.",
    features: [
      "Gourmet Bite-Sized Canapés",
      "Cold & Warm Selections",
      "Butler Service Available",
      "Minimum 20 Guests",
      "Bespoke Menu Planning",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    createdAt: 0n,
  },
  {
    id: 3n,
    title: "Private Event Buffets",
    description:
      "Fully customizable buffet spreads for corporate events and private celebrations. Choose from our Indo-Chinese, International, or fusion buffet packages.",
    features: [
      "Customizable Menu Options",
      "Live Cooking Stations",
      "Corporate & Private Events",
      "Minimum 30 Guests",
      "Full Event Support",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
    createdAt: 0n,
  },
  {
    id: 4n,
    title: "Packed Bentos",
    description:
      "Premium meal boxes crafted for corporate lunches, on-the-go dining, and team events. Each bento is thoughtfully curated with balanced, delicious options.",
    features: [
      "Premium Curated Meals",
      "Corporate & On-the-Go",
      "Customizable Options",
      "Minimum Order: 10 Boxes",
      "Delivery Available",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    createdAt: 0n,
  },
];

const EVENT_TYPES = [
  "Hi-Tea",
  "Cocktail Party",
  "Private Buffet",
  "Corporate Lunch",
  "Bento Order",
  "Wedding Reception",
  "Birthday Celebration",
  "Product Launch",
  "Other",
];

interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  guestCount: string;
  message: string;
}

export default function EventsPage() {
  useMetaTags({
    title: "Events & Private Dining",
    description:
      "Host your perfect event at ROOH — hi-tea spreads, cocktail canapés, private buffets, and corporate bento packages in Singapore.",
    ogImage:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200&q=80",
  });

  const { actor } = useActor();
  const { data: backendOfferings, isLoading } = useEventOfferings();
  const offerings: EventOffering[] =
    backendOfferings && backendOfferings.length > 0
      ? backendOfferings
      : FALLBACK_OFFERINGS;

  const [form, setForm] = useState<EnquiryForm>({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    preferredDate: "",
    guestCount: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (field: keyof EnquiryForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    if (!form.name || !form.email || !form.phone || !form.eventType) {
      setError("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await actor.createEventEnquiry(
        form.name,
        form.email,
        form.phone,
        form.eventType,
        form.preferredDate,
        BigInt(Number.parseInt(form.guestCount) || 0),
        form.message,
      );
      setSubmitted(true);
    } catch {
      setError("Failed to submit enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#111315]">
      {/* Hero */}
      <section
        className="relative min-h-[50vh] flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="events.section"
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 px-4 animate-fade-in">
          <p className="section-label mb-4">PRIVATE DINING & CATERING</p>
          <h1 className="section-heading text-5xl lg:text-6xl mb-4">
            Events at ROOH
          </h1>
          <p className="text-white/60 text-base max-w-xl mx-auto">
            Bespoke dining experiences for every occasion
          </p>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-24 px-4" data-ocid="events.section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-3">OUR SERVICES</p>
            <h2 className="section-heading">Event Offerings</h2>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
              data-ocid="events.loading_state"
            >
              {["a", "b", "c", "d"].map((id) => (
                <Skeleton key={id} className="h-72 bg-white/10" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {offerings.map((offering, i) => (
                <div
                  key={offering.id.toString()}
                  className="group bg-[#1A1D1F] overflow-hidden hover:shadow-gold transition-all duration-300"
                  data-ocid={`events.item.${i + 1}`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={
                        offering.imageUrl ||
                        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80"
                      }
                      alt={offering.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <h3
                      className="absolute bottom-4 left-6 font-display font-bold text-xl uppercase tracking-wide"
                      style={{ color: "#C9A84C" }}
                    >
                      {offering.title}
                    </h3>
                  </div>
                  <div className="p-6">
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                      {offering.description}
                    </p>
                    <ul className="space-y-2">
                      {offering.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-sm text-white/60"
                        >
                          <Check
                            className="w-4 h-4 flex-shrink-0"
                            style={{ color: "#C9A84C" }}
                          />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-24 px-4 bg-[#1A1D1F]" data-ocid="events.section">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-3">GET IN TOUCH</p>
            <h2 className="section-heading">Event Enquiry</h2>
          </div>

          {submitted ? (
            <div className="text-center py-12" data-ocid="events.success_state">
              <CheckCircle
                className="w-16 h-16 mx-auto mb-4"
                style={{ color: "#C9A84C" }}
              />
              <h3
                className="font-display font-bold text-2xl uppercase tracking-wide mb-3"
                style={{ color: "#C9A84C" }}
              >
                Enquiry Received!
              </h3>
              <p className="text-white/70">
                Thank you, {form.name}. Our events team will be in touch within
                24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
              data-ocid="events.panel"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                    Full Name *
                  </Label>
                  <Input
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="bg-[#111315] border-white/20 text-white"
                    placeholder="Your name"
                    required
                    data-ocid="events.input"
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
                    className="bg-[#111315] border-white/20 text-white"
                    placeholder="your@email.com"
                    required
                    data-ocid="events.input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                    Phone Number *
                  </Label>
                  <Input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="bg-[#111315] border-white/20 text-white"
                    placeholder="+65 XXXX XXXX"
                    required
                    data-ocid="events.input"
                  />
                </div>
                <div>
                  <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                    Event Type *
                  </Label>
                  <Select
                    value={form.eventType}
                    onValueChange={(v) => handleChange("eventType", v)}
                  >
                    <SelectTrigger
                      className="bg-[#111315] border-white/20 text-white"
                      data-ocid="events.select"
                    >
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1D1F] border-white/20">
                      {EVENT_TYPES.map((t) => (
                        <SelectItem key={t} value={t} className="text-white">
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                    Preferred Date
                  </Label>
                  <Input
                    type="date"
                    min={today}
                    value={form.preferredDate}
                    onChange={(e) =>
                      handleChange("preferredDate", e.target.value)
                    }
                    className="bg-[#111315] border-white/20 text-white"
                    data-ocid="events.input"
                  />
                </div>
                <div>
                  <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                    Expected Guest Count
                  </Label>
                  <Input
                    type="number"
                    min="1"
                    value={form.guestCount}
                    onChange={(e) => handleChange("guestCount", e.target.value)}
                    className="bg-[#111315] border-white/20 text-white"
                    placeholder="e.g. 50"
                    data-ocid="events.input"
                  />
                </div>
              </div>

              <div>
                <Label className="text-white/70 text-xs uppercase tracking-widest mb-2 block">
                  Message / Requirements
                </Label>
                <Textarea
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  className="bg-[#111315] border-white/20 text-white resize-none"
                  placeholder="Tell us about your event, theme, dietary requirements, or any special requests..."
                  rows={5}
                  data-ocid="events.textarea"
                />
              </div>

              {error && (
                <p
                  className="text-red-400 text-sm"
                  data-ocid="events.error_state"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || !actor}
                className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                data-ocid="events.submit_button"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? "Sending Enquiry..." : "Send Event Enquiry"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
