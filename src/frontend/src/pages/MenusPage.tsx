import type { MenuItem } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMetaTags } from "@/hooks/useMetaTags";
import { useMenuItems } from "@/hooks/useQueries";
import { useState } from "react";

const CATEGORIES = [
  { key: "Breakfast", label: "Breakfast & Morning Bites" },
  { key: "Indo-Chinese", label: "Indo-Chinese Specialties" },
  { key: "International", label: "International Favourites" },
  { key: "Set Menus", label: "Set Menus" },
];

const FALLBACK_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: 1n,
    category: "Breakfast",
    name: "Eggs Benedict",
    description:
      "Poached eggs on toasted English muffin with hollandaise sauce and Canadian bacon.",
    price: "$18",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 2n,
    category: "Breakfast",
    name: "Avocado Toast",
    description:
      "Smashed avocado on sourdough, cherry tomatoes, microgreens, and poached egg.",
    price: "$16",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 3n,
    category: "Breakfast",
    name: "French Toast",
    description:
      "Thick-cut brioche, maple syrup, fresh berries, and whipped cream.",
    price: "$15",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 4n,
    category: "Breakfast",
    name: "Full English Breakfast",
    description:
      "Eggs, bacon, sausage, baked beans, grilled tomato, mushrooms, and toast.",
    price: "$22",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 5n,
    category: "Breakfast",
    name: "Açaí Bowl",
    description:
      "Blended açaí topped with granola, banana, fresh fruits, and honey drizzle.",
    price: "$17",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 6n,
    category: "Breakfast",
    name: "Freshly Baked Croissant",
    description:
      "Buttery all-butter croissant served with jam and cultured butter.",
    price: "$8",
    isAvailable: true,
    createdAt: 0n,
  },
  // Indo-Chinese
  {
    id: 7n,
    category: "Indo-Chinese",
    name: "Kung Pao Noodles",
    description:
      "Wok-tossed noodles in bold Kung Pao sauce with peanuts, spring onions, and chillies.",
    price: "$19",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 8n,
    category: "Indo-Chinese",
    name: "Hakka Chilli Chicken",
    description:
      "Crispy chicken stir-fried with capsicums, onions, and spicy Hakka sauce.",
    price: "$22",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 9n,
    category: "Indo-Chinese",
    name: "Szechuan Fried Rice",
    description:
      "Wok-fried rice with vegetables in bold Szechuan spices and crispy shallots.",
    price: "$18",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 10n,
    category: "Indo-Chinese",
    name: "Veg Manchurian",
    description:
      "Deep-fried vegetable dumplings tossed in a tangy Manchurian sauce.",
    price: "$16",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 11n,
    category: "Indo-Chinese",
    name: "Chilli Paneer",
    description:
      "Cottage cheese cubes stir-fried with peppers in a spicy Indo-Chinese sauce.",
    price: "$19",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 12n,
    category: "Indo-Chinese",
    name: "Crispy Honey Prawns",
    description:
      "Tiger prawns in a light batter glazed with honey chilli sauce and sesame.",
    price: "$26",
    isAvailable: true,
    createdAt: 0n,
  },
  // International
  {
    id: 13n,
    category: "International",
    name: "Grilled Salmon",
    description:
      "Atlantic salmon fillet, lemon herb butter, seasonal vegetables, and saffron rice.",
    price: "$34",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 14n,
    category: "International",
    name: "Mushroom Risotto",
    description:
      "Creamy Arborio rice with wild mushrooms, truffle oil, and aged Parmesan.",
    price: "$24",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 15n,
    category: "International",
    name: "Wagyu Beef Burger",
    description:
      "Australian Wagyu patty, caramelised onions, aged cheddar, and truffle aioli.",
    price: "$32",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 16n,
    category: "International",
    name: "Penne Arrabbiata",
    description:
      "Penne pasta in a spicy tomato sauce with garlic, basil, and chilli flakes.",
    price: "$21",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 17n,
    category: "International",
    name: "Caesar Salad",
    description:
      "Romaine, house-made Caesar dressing, Parmesan shavings, croutons, and anchovies.",
    price: "$18",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 18n,
    category: "International",
    name: "Roasted Chicken",
    description:
      "Herb-roasted half chicken, roasted vegetables, mashed potato, and jus.",
    price: "$28",
    isAvailable: true,
    createdAt: 0n,
  },
  // Set Menus
  {
    id: 19n,
    category: "Set Menus",
    name: "Business Lunch Set",
    description:
      "2-course curated set perfect for business lunches. Choice of starter and main.",
    price: "$35 / person",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 20n,
    category: "Set Menus",
    name: "Premium Business Set",
    description:
      "3-course elevated dining experience. Starter, main, and dessert — perfectly paired.",
    price: "$48 / person",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 21n,
    category: "Set Menus",
    name: "Group Celebration Package",
    description:
      "Celebratory 4-course feast for groups of 8 or more. Customisable to dietary needs.",
    price: "$65 / person",
    isAvailable: true,
    createdAt: 0n,
  },
  {
    id: 22n,
    category: "Set Menus",
    name: "Corporate Buffet Package",
    description:
      "Premium buffet spread with live stations. Minimum 20 guests. Setup included.",
    price: "$85 / person",
    isAvailable: true,
    createdAt: 0n,
  },
];

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <div
      className="flex items-start justify-between p-5 border-b border-white/10 hover:bg-white/5 transition-colors duration-200 group"
      data-ocid={`menu.item.${index}`}
    >
      <div className="flex-1 pr-4">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-display font-semibold text-base text-white group-hover:text-primary transition-colors">
            {item.name}
          </h3>
          {!item.isAvailable && (
            <Badge variant="secondary" className="text-xs">
              Unavailable
            </Badge>
          )}
        </div>
        <p className="text-white/55 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
      <span
        className="font-display font-semibold text-base flex-shrink-0"
        style={{ color: "#C9A84C" }}
      >
        {item.price}
      </span>
    </div>
  );
}

export default function MenusPage() {
  useMetaTags({
    title: "Our Menus",
    description:
      "Explore ROOH's diverse menus — from fresh breakfast bites and signature Indo-Chinese specialties to international favourites and curated set menus.",
  });

  const { data: backendItems, isLoading } = useMenuItems();
  const items: MenuItem[] =
    backendItems && backendItems.length > 0 ? backendItems : FALLBACK_ITEMS;

  const getByCategory = (cat: string) =>
    items.filter((i) => i.category === cat && i.isAvailable);

  return (
    <div className="bg-[#111315]">
      {/* Hero */}
      <section
        className="relative min-h-[50vh] flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="menus.section"
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 px-4 animate-fade-in">
          <p className="section-label mb-4">CULINARY EXCELLENCE</p>
          <h1 className="section-heading text-5xl lg:text-6xl mb-4">
            Our Menus
          </h1>
          <p className="text-white/60 text-base tracking-wide max-w-xl mx-auto">
            From Morning to Evening — a Curated Selection for Every Palate
          </p>
        </div>
      </section>

      {/* Tabs Menu */}
      <section
        className="py-16 px-4 max-w-5xl mx-auto"
        data-ocid="menus.section"
      >
        {isLoading ? (
          <div className="space-y-4" data-ocid="menus.loading_state">
            {[...Array(6)].map((_, i) => (
              <Skeleton
                key={`skel-${i * 31 + 7}`}
                className="h-16 w-full bg-white/10"
              />
            ))}
          </div>
        ) : (
          <Tabs defaultValue="Breakfast">
            <TabsList className="flex flex-wrap w-full h-auto gap-2 bg-[#1A1D1F] p-2 mb-10">
              {CATEGORIES.map((cat) => (
                <TabsTrigger
                  key={cat.key}
                  value={cat.key}
                  className="flex-1 min-w-fit text-xs uppercase tracking-widest font-bold data-[state=active]:bg-primary data-[state=active]:text-[#141516]"
                  data-ocid="menus.tab"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {CATEGORIES.map((cat) => (
              <TabsContent key={cat.key} value={cat.key}>
                <div className="mb-6">
                  <h2
                    className="font-display font-bold text-2xl"
                    style={{ color: "#C9A84C" }}
                  >
                    {cat.label}
                  </h2>
                  <div
                    className="w-16 h-px mt-2"
                    style={{ backgroundColor: "#C9A84C" }}
                  />
                </div>
                <div className="bg-[#1A1D1F]">
                  {getByCategory(cat.key).length === 0 ? (
                    <p
                      className="text-white/40 text-center py-12"
                      data-ocid="menus.empty_state"
                    >
                      No items in this category.
                    </p>
                  ) : (
                    getByCategory(cat.key).map((item, idx) => (
                      <MenuItemCard
                        key={item.id.toString()}
                        item={item}
                        index={idx + 1}
                      />
                    ))
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </section>
    </div>
  );
}
