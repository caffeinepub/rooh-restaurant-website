import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { Award, Clock, Heart, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const highlights = [
  {
    title: "Breakfast & Morning Bites",
    description:
      "Start your day right with freshly crafted morning dishes, artisan coffee, and wholesome favourites.",
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&q=80",
    tag: "7AM – 12PM",
  },
  {
    title: "Indo-Chinese Specialties",
    description:
      "Bold, fiery, and unforgettable. Our Indo-Chinese dishes blend the best of two great culinary worlds.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80",
    tag: "Signature",
  },
  {
    title: "International Favourites",
    description:
      "From grilled salmon to wagyu burgers — globally inspired comfort dishes with a modern twist.",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
    tag: "All Day",
  },
  {
    title: "Events & Private Dining",
    description:
      "Host your perfect occasion with bespoke menus, elegant canapés, and tailored buffet packages.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80",
    tag: "Private Dining",
  },
];

const whyRooh = [
  {
    icon: <Star className="w-6 h-6" />,
    title: "Premium Ingredients",
    desc: "Sourced fresh daily from local and international producers for the finest quality.",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Bold, Authentic Flavours",
    desc: "Recipes crafted with passion — from classic family preparations to modern innovations.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "All-Day Dining",
    desc: "From sunrise breakfasts to intimate evening dinners — ROOH is open for every moment.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Warm Hospitality",
    desc: "Our team brings genuine warmth and attentiveness to every single dining experience.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Food Critic",
    text: "ROOH has redefined all-day dining in Singapore. The Indo-Chinese fusion is absolutely outstanding — bold yet refined.",
    stars: 5,
  },
  {
    name: "James Tan",
    role: "Regular Guest",
    text: "Every visit feels special. The ambiance is stunning, the service is impeccable, and the Kung Pao Noodles are the best in town.",
    stars: 5,
  },
  {
    name: "Sophie Chen",
    role: "Corporate Event Planner",
    text: "We hosted our annual corporate dinner at ROOH and it was a tremendous success. Flawless execution from start to finish.",
    stars: 5,
  },
];

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  useMetaTags({
    title: "ROOH — Soulful Dining",
    description:
      "A contemporary all-day dining destination at VIBE Hotel Orchard, Singapore. Experience bold Indo-Chinese flavours and global culinary favourites.",
    ogImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
  });

  return (
    <div className="bg-[#111315]">
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="home.section"
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 px-4 max-w-4xl mx-auto animate-fade-in">
          <p className="section-label mb-4">AT VIBE HOTEL ORCHARD, SINGAPORE</p>
          <h1
            className="font-display font-bold text-8xl sm:text-9xl lg:text-[12rem] uppercase tracking-widest leading-none mb-6"
            style={{ color: "#C9A84C" }}
          >
            ROOH
          </h1>
          <p
            className="text-xl sm:text-2xl lg:text-3xl font-light tracking-[0.3em] uppercase mb-4"
            style={{ color: "#EDE4D0" }}
          >
            Soulful Dining
          </p>
          <p className="text-white/60 text-sm sm:text-base tracking-widest uppercase mb-12">
            A Fusion of Bold Flavours &amp; Global Culinary Favourites
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/reservations"
              className="btn-gold"
              data-ocid="home.primary_button"
            >
              Reserve a Table
            </Link>
            <Link
              to="/menus"
              className="btn-gold-outline"
              data-ocid="home.secondary_button"
            >
              Explore Menu
            </Link>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-white/20" />
        </div>
      </section>

      {/* About Intro — Green Section */}
      <section className="bg-[#2D6A4F] py-20 px-4" data-ocid="home.section">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <p className="section-label mb-4" style={{ color: "#C9A84C" }}>
              WELCOME TO ROOH
            </p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white uppercase tracking-wide mb-6">
              Soulful Dining,{" "}
              <span style={{ color: "#C9A84C" }}>Every Moment</span>
            </h2>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              Nestled within the VIBE Hotel Orchard, ROOH is where contemporary
              all-day dining meets the soul of bold Indo-Chinese cuisine. We
              believe every meal should be an experience — crafted with care,
              served with warmth, and remembered with joy.
            </p>
            <Link
              to="/about"
              className="btn-gold-outline"
              data-ocid="home.secondary_button"
            >
              Our Story
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Culinary Highlights */}
      <section className="py-24 px-4 bg-[#111315]" data-ocid="home.section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-label mb-3">WHAT WE OFFER</p>
            <h2 className="section-heading">Culinary Excellence</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 100}>
                <div
                  className="group relative overflow-hidden bg-[#1A1D1F] card-hover cursor-pointer"
                  data-ocid={`home.item.${i + 1}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span
                      className="absolute top-3 right-3 text-xs font-bold uppercase tracking-widest px-3 py-1"
                      style={{ backgroundColor: "#C9A84C", color: "#141516" }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3
                      className="font-display font-semibold text-lg mb-2"
                      style={{ color: "#C9A84C" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-12">
            <Link
              to="/menus"
              className="btn-gold"
              data-ocid="home.primary_button"
            >
              View Full Menu
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Ambiance Section */}
      <section
        className="relative py-32 px-4 flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
        data-ocid="home.section"
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <p className="section-label mb-4">THE AMBIANCE</p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl uppercase tracking-wide mb-6 text-white">
              Designed for{" "}
              <span style={{ color: "#C9A84C" }}>Every Moment</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Whether you’re catching up over a leisurely breakfast, sealing a
              deal at lunch, or celebrating a special occasion in the evening —
              ROOH’s elegant interiors create the perfect backdrop for every
              occasion.
            </p>
            <Link
              to="/reservations"
              className="btn-gold"
              data-ocid="home.primary_button"
            >
              Book a Table
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Why ROOH */}
      <section className="py-24 px-4 bg-[#1A1D1F]" data-ocid="home.section">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-label mb-3">OUR PROMISE</p>
            <h2 className="section-heading">Why ROOH?</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyRooh.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 100}>
                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border"
                    style={{ borderColor: "#C9A84C", color: "#C9A84C" }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className="font-display font-semibold text-lg mb-2"
                    style={{ color: "#C9A84C" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-[#111315]" data-ocid="home.section">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-label mb-3">GUEST REVIEWS</p>
            <h2 className="section-heading">What Our Guests Say</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 150}>
                <div
                  className="p-8 border"
                  style={{
                    borderColor: "#C9A84C33",
                    backgroundColor: "#1A1D1F",
                  }}
                  data-ocid={`home.item.${i + 1}`}
                >
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].slice(0, t.stars).map((n) => (
                      <Star
                        key={`star-${n}`}
                        className="w-4 h-4 fill-current"
                        style={{ color: "#C9A84C" }}
                      />
                    ))}
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed mb-6 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-white/40 text-xs uppercase tracking-wide">
                      {t.role}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="bg-[#2D6A4F] py-16 px-4 text-center"
        data-ocid="home.section"
      >
        <AnimatedSection>
          <p className="section-label mb-3" style={{ color: "#C9A84C" }}>
            READY TO DINE?
          </p>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white uppercase tracking-wide mb-6">
            Reserve Your Table at ROOH
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/reservations"
              className="btn-gold"
              data-ocid="home.primary_button"
            >
              Book a Table
            </Link>
            <Link
              to="/events"
              className="btn-gold-outline"
              data-ocid="home.secondary_button"
            >
              Plan an Event
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
