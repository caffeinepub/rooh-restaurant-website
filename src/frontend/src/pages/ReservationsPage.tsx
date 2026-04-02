import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import { useMetaTags } from "@/hooks/useMetaTags";
import { CheckCircle, Clock, Loader2, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const TIME_SLOTS = [
  "07:00 AM",
  "07:30 AM",
  "08:00 AM",
  "08:30 AM",
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
  "09:00 PM",
  "09:30 PM",
];

const GUEST_OPTIONS = Array.from({ length: 20 }, (_, i) => i + 1);

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  numberOfGuests: string;
  specialRequests: string;
}

export default function ReservationsPage() {
  useMetaTags({
    title: "Reservations",
    description:
      "Book a table at ROOH — Singapore's premier soulful dining destination at VIBE Hotel Orchard. Reserve online in minutes.",
  });

  const { actor } = useActor();
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    numberOfGuests: "2",
    specialRequests: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      setError("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const id = await actor.createReservation(
        form.name,
        form.email,
        form.phone,
        form.date,
        form.time,
        BigInt(Number.parseInt(form.numberOfGuests)),
        form.specialRequests,
      );
      setConfirmationId(id.toString());
    } catch {
      setError("Failed to submit reservation. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmationId) {
    return (
      <div
        className="bg-[#111315] min-h-screen flex items-center justify-center px-4"
        data-ocid="reservations.success_state"
      >
        <div className="text-center max-w-md">
          <CheckCircle
            className="w-16 h-16 mx-auto mb-6"
            style={{ color: "#C9A84C" }}
          />
          <h2
            className="font-display font-bold text-3xl uppercase tracking-wide mb-4"
            style={{ color: "#C9A84C" }}
          >
            Reservation Confirmed!
          </h2>
          <p className="text-white/70 mb-4">
            Thank you, <strong className="text-white">{form.name}</strong>. Your
            table has been reserved.
          </p>
          <div className="p-4 border border-white/20 mb-6">
            <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
              Booking Reference
            </p>
            <p
              className="font-display font-bold text-2xl"
              style={{ color: "#C9A84C" }}
            >
              ROOH-{confirmationId}
            </p>
          </div>
          <div className="text-white/60 text-sm space-y-1 mb-8">
            <p>
              {form.date} at {form.time}
            </p>
            <p>Party of {form.numberOfGuests}</p>
            <p>A confirmation will be sent to {form.email}</p>
          </div>
          <button
            type="button"
            className="btn-gold"
            onClick={() => {
              setConfirmationId(null);
              setForm({
                name: "",
                email: "",
                phone: "",
                date: "",
                time: "",
                numberOfGuests: "2",
                specialRequests: "",
              });
            }}
            data-ocid="reservations.primary_button"
          >
            Make Another Reservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#111315]">
      {/* Hero */}
      <section
        className="relative min-h-[45vh] flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="reservations.section"
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 px-4 animate-fade-in">
          <p className="section-label mb-4">DINE WITH US</p>
          <h1 className="section-heading text-5xl lg:text-6xl mb-4">
            Reserve a Table
          </h1>
          <p className="text-white/60">Book your dining experience at ROOH</p>
        </div>
      </section>

      <section className="py-16 px-4" data-ocid="reservations.section">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2" data-ocid="reservations.panel">
              <h2
                className="font-display font-bold text-2xl uppercase tracking-wide mb-8"
                style={{ color: "#C9A84C" }}
              >
                Reservation Details
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label
                      htmlFor="res-name"
                      className="text-white/70 text-xs uppercase tracking-widest mb-2 block"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="res-name"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="bg-[#1A1D1F] border-white/20 text-white focus:border-primary"
                      placeholder="Your name"
                      required
                      data-ocid="reservations.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="res-email"
                      className="text-white/70 text-xs uppercase tracking-widest mb-2 block"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="res-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="bg-[#1A1D1F] border-white/20 text-white focus:border-primary"
                      placeholder="your@email.com"
                      required
                      data-ocid="reservations.input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label
                      htmlFor="res-phone"
                      className="text-white/70 text-xs uppercase tracking-widest mb-2 block"
                    >
                      Phone Number *
                    </Label>
                    <Input
                      id="res-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="bg-[#1A1D1F] border-white/20 text-white focus:border-primary"
                      placeholder="+65 XXXX XXXX"
                      required
                      data-ocid="reservations.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="res-guests"
                      className="text-white/70 text-xs uppercase tracking-widest mb-2 block"
                    >
                      Number of Guests *
                    </Label>
                    <Select
                      value={form.numberOfGuests}
                      onValueChange={(v) => handleChange("numberOfGuests", v)}
                    >
                      <SelectTrigger
                        className="bg-[#1A1D1F] border-white/20 text-white"
                        data-ocid="reservations.select"
                      >
                        <SelectValue placeholder="Guests" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1A1D1F] border-white/20">
                        {GUEST_OPTIONS.map((n) => (
                          <SelectItem
                            key={n}
                            value={n.toString()}
                            className="text-white hover:text-primary"
                          >
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label
                      htmlFor="res-date"
                      className="text-white/70 text-xs uppercase tracking-widest mb-2 block"
                    >
                      Preferred Date *
                    </Label>
                    <Input
                      id="res-date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      className="bg-[#1A1D1F] border-white/20 text-white focus:border-primary"
                      required
                      data-ocid="reservations.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="res-time"
                      className="text-white/70 text-xs uppercase tracking-widest mb-2 block"
                    >
                      Preferred Time *
                    </Label>
                    <Select
                      value={form.time}
                      onValueChange={(v) => handleChange("time", v)}
                    >
                      <SelectTrigger
                        className="bg-[#1A1D1F] border-white/20 text-white"
                        data-ocid="reservations.select"
                      >
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1A1D1F] border-white/20 max-h-56">
                        {TIME_SLOTS.map((slot) => (
                          <SelectItem
                            key={slot}
                            value={slot}
                            className="text-white hover:text-primary"
                          >
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="res-requests"
                    className="text-white/70 text-xs uppercase tracking-widest mb-2 block"
                  >
                    Special Requests
                  </Label>
                  <Textarea
                    id="res-requests"
                    value={form.specialRequests}
                    onChange={(e) =>
                      handleChange("specialRequests", e.target.value)
                    }
                    className="bg-[#1A1D1F] border-white/20 text-white focus:border-primary resize-none"
                    placeholder="Dietary requirements, celebrations, accessibility needs..."
                    rows={4}
                    data-ocid="reservations.textarea"
                  />
                </div>

                {error && (
                  <p
                    className="text-red-400 text-sm"
                    data-ocid="reservations.error_state"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting || !actor}
                  className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  data-ocid="reservations.submit_button"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {submitting
                    ? "Confirming Reservation..."
                    : "Confirm Reservation"}
                </button>
              </form>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-8">
              <div className="p-6 border border-white/10 bg-[#1A1D1F]">
                <h3
                  className="font-display font-semibold text-lg mb-4"
                  style={{ color: "#C9A84C" }}
                >
                  Opening Hours
                </h3>
                <div className="space-y-2">
                  {[
                    { day: "Monday – Friday", hours: "7:00 AM – 10:00 PM" },
                    { day: "Saturday – Sunday", hours: "7:00 AM – 10:00 PM" },
                    { day: "Public Holidays", hours: "8:00 AM – 9:00 PM" },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <span className="text-white/50 text-sm">{h.day}</span>
                      <span className="text-white/80 text-sm">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 border border-white/10 bg-[#1A1D1F]">
                <h3
                  className="font-display font-semibold text-lg mb-4"
                  style={{ color: "#C9A84C" }}
                >
                  Location
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <MapPin
                      className="w-4 h-4 mt-1 flex-shrink-0"
                      style={{ color: "#C9A84C" }}
                    />
                    <div>
                      <p className="text-white/80 text-sm">
                        VIBE Hotel Orchard
                      </p>
                      <p className="text-white/60 text-sm">550 Orchard Road</p>
                      <p className="text-white/60 text-sm">Singapore 238826</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Phone
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "#C9A84C" }}
                    />
                    <p className="text-white/80 text-sm">+65 6000 0000</p>
                  </div>
                  <div className="flex gap-3">
                    <Clock
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "#C9A84C" }}
                    />
                    <p className="text-white/60 text-sm text-xs">
                      Walk-ins welcome subject to availability
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6" style={{ backgroundColor: "#2D6A4F" }}>
                <p className="text-white/80 text-sm leading-relaxed">
                  For large group reservations (10+), private dining, or special
                  occasions, please contact us directly at{" "}
                  <a
                    href="mailto:info@rooh.sg"
                    className="underline"
                    style={{ color: "#C9A84C" }}
                  >
                    info@rooh.sg
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
