import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

import img1 from "@assets/IMG_1257_1762042711443.jpg";
import img2 from "@assets/IMG_1260_1762042711444.jpg";
import img3 from "@assets/IMG_1262_1762042711444.jpg";
import img4 from "@assets/IMG_1265_1762042711445.jpg";
import img5 from "@assets/IMG_1266_1762042711445.jpg";
import img6 from "@assets/IMG_1267_1762042711446.jpg";
import img7 from "@assets/IMG_1268_1762042711446.jpg";
import img8 from "@assets/IMG_1269_1762042711447.jpg";
import img9 from "@assets/IMG_1270_1762042711447.jpg";
import img10 from "@assets/IMG_1271_1762042711448.jpg";
import img11 from "@assets/IMG_1272_1762042711448.jpg";
import img12 from "@assets/IMG_1273_1762042711448.jpg";
import img13 from "@assets/IMG_1274_1762042711449.jpg";
import img14 from "@assets/IMG_1275_1762042711449.jpg";

const portfolioItems = [
  { id: 1, src: img1, category: "Character Art", title: "Character Scene 1" },
  { id: 2, src: img2, category: "Character Art", title: "Character Scene 2" },
  { id: 3, src: img3, category: "Character Art", title: "Character Scene 3" },
  { id: 4, src: img4, category: "Line Art", title: "Line Art 1" },
  { id: 5, src: img5, category: "Line Art", title: "Line Art 2" },
  { id: 6, src: img6, category: "Character Art", title: "Character Scene 4" },
  { id: 7, src: img7, category: "Character Art", title: "Character Scene 5" },
  { id: 8, src: img8, category: "Character Art", title: "Character Scene 6" },
  { id: 9, src: img9, category: "Character Art", title: "Character Scene 7" },
  { id: 10, src: img10, category: "Character Art", title: "Character Scene 8" },
  { id: 11, src: img11, category: "Line Art", title: "Line Art 3" },
  { id: 12, src: img12, category: "Line Art", title: "Line Art 4" },
  { id: 13, src: img13, category: "Line Art", title: "Line Art 5" },
  { id: 14, src: img14, category: "Line Art", title: "Line Art 6" },
];

const categories = ["All", "Character Art", "Line Art"];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredItems = selectedCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-serif font-bold text-5xl md:text-6xl mb-6" data-testid="text-portfolio-title">
            Portfolio
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Take a peek at what we've worked on so far! Browse our collection of character art, book illustrations, and more.
          </p>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer px-6 py-2 text-sm hover-elevate active-elevate-2"
                onClick={() => setSelectedCategory(category)}
                data-testid={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {category}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden cursor-pointer hover-elevate transition-all"
                onClick={() => setLightboxImage(item.src)}
                data-testid={`portfolio-item-${item.id}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-white font-semibold text-lg mb-1">{item.title}</p>
                      <p className="text-white/80 text-sm">{item.category}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          data-testid="lightbox"
        >
          <button
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={() => setLightboxImage(null)}
            aria-label="Close lightbox"
            data-testid="button-close-lightbox"
          >
            <X className="h-6 w-6 text-white" />
          </button>
          <img
            src={lightboxImage}
            alt="Portfolio item"
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
