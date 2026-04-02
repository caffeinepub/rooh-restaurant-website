import { useMetaTags } from "@/hooks/useMetaTags";
import { Link } from "@tanstack/react-router";
import { Flame, Leaf, Sparkles, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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

const values = [
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "Fresh Ingredients",
    desc: "We source the finest local and international produce daily, ensuring every dish is crafted from the freshest ingredients available.",
  },
  {
    icon: <Flame className="w-8 h-8" />,
    title: "Bold Flavours",
    desc: "Our chefs embrace bold, vibrant flavours inspired by Indo-Chinese traditions and global culinary innovation.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Warm Hospitality",
    desc: "At ROOH, you are always more than just a guest — you are part of our family. Expect genuine warmth in every interaction.",
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Every Moment",
    desc: "From quiet morning breakfasts to festive evening celebrations, ROOH is your destination for every dining moment.",
  },
];

const audience = [
  {
    title: "Hotel Guests",
    desc: "The ideal choice for VIBE Hotel guests seeking a premium in-hotel dining experience.",
  },
  {
    title: "Families",
    desc: "Spacious, welcoming, and perfect for family brunches and celebratory gatherings.",
  },
  {
    title: "Professionals",
    desc: "A sophisticated setting for business lunches, client meetings, and networking dinners.",
  },
  {
    title: "Food Lovers",
    desc: "For those who live to eat and seek authentic, adventurous flavours in every bite.",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
  "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=600&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
];

export default function AboutPage() {
  useMetaTags({
    title: "About Us",
    description:
      "Discover the ROOH story — a soulful dining philosophy rooted in bold Indo-Chinese flavours, fresh ingredients, and warm hospitality at VIBE Hotel Orchard, Singapore.",
    ogImage:
      "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1200&q=80",
  });

  return (
    <div className="bg-[#111315]">
      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="about.section"
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 px-4 animate-fade-in">
          <p className="section-label mb-4">OUR STORY</p>
          <h1 className="section-heading text-5xl lg:text-6xl mb-4">
            About ROOH
          </h1>
          <p className="text-white/60 text-lg tracking-wider">
            Where Every Dish Tells a Story
          </p>
        </div>
      </section>

      {/* The Story */}
      <section className="py-24 px-4 bg-[#1A1D1F]" data-ocid="about.section">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="section-label mb-4">THE ROOH STORY</p>
              <h2
                className="font-display font-bold text-3xl lg:text-4xl uppercase tracking-wide mb-6"
                style={{ color: "#C9A84C" }}
              >
                Born From a Passion for Soulful Dining
              </h2>
              <p className="text-white/70 leading-relaxed mb-4">
                ROOH was conceived with a single vision: to create a dining
                space where food transcends the ordinary. Located at the heart
                of Singapore’s premier lifestyle district — VIBE Hotel Orchard
                on 550 Orchard Road — ROOH is a destination for those who seek
                more than a meal.
              </p>
              <p className="text-white/70 leading-relaxed mb-4">
                The name "ROOH" means soul in Sanskrit — an acknowledgment that
                the best food nourishes not just the body, but the spirit. Our
                chefs draw inspiration from the rich tapestry of Indo-Chinese
                culinary traditions, weaving in global influences to create
                dishes that feel both familiar and thrillingly new.
              </p>
              <p className="text-white/70 leading-relaxed">
                From the first cup of morning coffee to the last dessert of the
                evening, every moment at ROOH is crafted with intention, care,
                and an unwavering commitment to excellence.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                  alt="ROOH Restaurant Ambiance"
                  className="w-full h-[500px] object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute -bottom-6 -left-6 w-40 h-40 flex flex-col items-center justify-center text-center"
                  style={{ backgroundColor: "#C9A84C" }}
                >
                  <span className="font-display font-bold text-4xl text-[#141516]">
                    ROOH
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#141516]/70 mt-1">
                    Since 2023
                  </span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Soulful Dining Concept — Green */}
      <section className="py-24 px-4 bg-[#2D6A4F]" data-ocid="about.section">
        <div className="max-w-5xl mx-auto text-center">
          <AnimatedSection>
            <p className="section-label mb-4" style={{ color: "#C9A84C" }}>
              OUR CONCEPT
            </p>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white uppercase tracking-wide mb-8">
              The &ldquo;Soulful Dining&rdquo; Philosophy
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              Soulful dining is not just a tagline — it is a commitment. At
              ROOH, we believe that food has the power to evoke emotion, spark
              conversation, and create lasting memories. Every ingredient is
              chosen with purpose. Every dish is a story. Every service is an
              act of care.
            </p>
            <p className="text-white/80 text-lg leading-relaxed">
              Our menu spans the full arc of the day, from energising morning
              breakfasts to bold lunch specials and elegant evening dinners.
              Whatever time you walk through our doors, you will be received as
              a cherished guest.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 px-4 bg-[#111315]" data-ocid="about.section">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-label mb-3">OUR VALUES</p>
            <h2 className="section-heading">What We Stand For</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 100}>
                <div className="text-center p-6 border border-white/10 hover:border-primary/40 transition-colors duration-300">
                  <div
                    className="flex justify-center mb-4"
                    style={{ color: "#C9A84C" }}
                  >
                    {v.icon}
                  </div>
                  <h3
                    className="font-display font-semibold text-lg mb-3"
                    style={{ color: "#C9A84C" }}
                  >
                    {v.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 px-4 bg-[#1A1D1F]" data-ocid="about.section">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="section-label mb-3">OUR GUESTS</p>
            <h2 className="section-heading">A Place for Everyone</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audience.map((a, i) => (
              <AnimatedSection key={a.title} delay={i * 100}>
                <div className="p-6 border-l-2 border-primary">
                  <h3 className="font-display font-semibold text-xl mb-3 text-white">
                    {a.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {a.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery Strip */}
      <section className="py-0" data-ocid="about.section">
        <div className="flex">
          {galleryImages.map((src, i) => (
            <div key={src} className="flex-1 h-64 overflow-hidden">
              <img
                src={src}
                alt={`ROOH ambiance ${i + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-4 bg-[#2D6A4F] text-center"
        data-ocid="about.section"
      >
        <AnimatedSection>
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white uppercase tracking-wide mb-6">
            Come Experience ROOH
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/reservations"
              className="btn-gold"
              data-ocid="about.primary_button"
            >
              Book a Table
            </Link>
            <Link
              to="/menus"
              className="btn-gold-outline"
              data-ocid="about.secondary_button"
            >
              View Our Menus
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
