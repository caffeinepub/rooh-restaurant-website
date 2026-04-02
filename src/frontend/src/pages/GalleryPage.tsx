import type { GalleryItem } from "@/backend";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useMetaTags } from "@/hooks/useMetaTags";
import { useGalleryItems } from "@/hooks/useQueries";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";

const FALLBACK_GALLERY: GalleryItem[] = [
  {
    id: 1n,
    caption: "Artisan breakfast spread with seasonal fruits",
    category: "Food",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 2n,
    caption: "ROOH dining room — elegant and welcoming",
    category: "Ambiance",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 3n,
    caption: "Indo-Chinese Kung Pao Noodles",
    category: "Food",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 4n,
    caption: "Private event setup — Corporate Dinner",
    category: "Events",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 5n,
    caption: "International Grilled Salmon",
    category: "Food",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 6n,
    caption: "Warm and intimate restaurant ambiance",
    category: "Ambiance",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 7n,
    caption: "ROOH breakfast — morning bites",
    category: "Food",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 8n,
    caption: "Cocktail canapés event spread",
    category: "Events",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
  {
    id: 9n,
    caption: "Restaurant dining area — evening service",
    category: "Ambiance",
    image: {
      getDirectURL: () =>
        "https://images.unsplash.com/photo-1592861956120-e524fc739696?w=800&q=80",
    } as any,
    createdAt: 0n,
  },
];

const CATEGORIES = ["All", "Food", "Ambiance", "Events"];

export default function GalleryPage() {
  useMetaTags({
    title: "Gallery",
    description:
      "Explore ROOH's gallery — a visual journey through our food, elegant ambiance, and memorable events at VIBE Hotel Orchard, Singapore.",
    ogImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
  });

  const { data: backendItems, isLoading } = useGalleryItems();
  const allItems: GalleryItem[] =
    backendItems && backendItems.length > 0 ? backendItems : FALLBACK_GALLERY;

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goToPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const goToNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="bg-[#111315]">
      {/* Hero */}
      <section
        className="relative min-h-[45vh] flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="gallery.section"
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 px-4 animate-fade-in">
          <p className="section-label mb-4">VISUAL JOURNEY</p>
          <h1 className="section-heading text-5xl lg:text-6xl mb-4">
            Our Gallery
          </h1>
          <p className="text-white/60">Food, Ambiance &amp; Events</p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 px-4" data-ocid="gallery.section">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-[#141516]"
                    : "border border-white/30 text-white/70 hover:border-primary hover:text-primary"
                }`}
                data-ocid="gallery.tab"
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              data-ocid="gallery.loading_state"
            >
              {[...Array(9)].map((_, i) => (
                <Skeleton
                  key={`skel-${i * 31 + 7}`}
                  className="h-64 bg-white/10"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20" data-ocid="gallery.empty_state">
              <p className="text-white/40">No items in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((item, idx) => (
                <button
                  type="button"
                  key={item.id.toString()}
                  className="relative group overflow-hidden cursor-pointer aspect-[4/3] w-full text-left"
                  onClick={() => openLightbox(idx)}
                  onKeyDown={(e) => e.key === "Enter" && openLightbox(idx)}
                  data-ocid={`gallery.item.${idx + 1}`}
                >
                  <img
                    src={item.image.getDirectURL()}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end">
                    <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white text-sm font-medium">
                        {item.caption}
                      </p>
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: "#C9A84C" }}
                      >
                        {item.category}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Dialog
        open={lightboxIndex !== null}
        onOpenChange={(open) => {
          if (!open) closeLightbox();
        }}
      >
        <DialogContent
          className="max-w-5xl w-full bg-black/95 border-white/10 p-0 overflow-hidden"
          data-ocid="gallery.modal"
        >
          {currentItem && (
            <div className="relative">
              <button
                type="button"
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center text-white/70 hover:text-white bg-black/50 rounded-full"
                data-ocid="gallery.close_button"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative">
                <img
                  src={currentItem.image.getDirectURL()}
                  alt={currentItem.caption}
                  className="w-full max-h-[70vh] object-contain"
                />
                {/* Prev/Next */}
                <button
                  type="button"
                  onClick={goToPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/60 text-white hover:bg-primary hover:text-[#141516] rounded-full transition-colors"
                  data-ocid="gallery.pagination_prev"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/60 text-white hover:bg-primary hover:text-[#141516] rounded-full transition-colors"
                  data-ocid="gallery.pagination_next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 text-center bg-[#111315]">
                <p className="text-white/80 text-sm">{currentItem.caption}</p>
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#C9A84C" }}
                >
                  {currentItem.category}
                </span>
                <p className="text-white/30 text-xs mt-1">
                  {lightboxIndex! + 1} / {filtered.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
