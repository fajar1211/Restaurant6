import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/hero-ramen.jpg";
import interiorImg from "@/assets/interior-booth.jpg";
import tonkotsuImg from "@/assets/tonkotsu-ramen.jpg";
import shoyuImg from "@/assets/shoyu-ramen.jpg";
import veganImg from "@/assets/vegan-ramen.jpg";
import spicyImg from "@/assets/spicy-ramen.jpg";
import chefImg from "@/assets/chef-preparation.jpg";
import spreadImg from "@/assets/gallery-spread.jpg";

const images = [
  { src: heroImg, alt: "Signature ramen bowl", category: "Food" },
  { src: interiorImg, alt: "Solo dining booths", category: "Interior" },
  { src: tonkotsuImg, alt: "Tonkotsu ramen", category: "Food" },
  { src: chefImg, alt: "Chef preparing noodles", category: "Kitchen" },
  { src: shoyuImg, alt: "Shoyu ramen", category: "Food" },
  { src: spreadImg, alt: "Ramen variety spread", category: "Food" },
  { src: spicyImg, alt: "Tantanmen ramen", category: "Food" },
  { src: veganImg, alt: "Vegan miso ramen", category: "Food" },
];

const GalleryPage = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <main>
      <section className="relative h-[60vh] w-full overflow-hidden">
        <img src={spreadImg} alt="Gallery hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Visual Journey</p>
          <h1 className="font-display text-5xl md:text-6xl mb-4">Gallery</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A glimpse into the world of Connective — our bowls, our booths, our craft.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <SectionReveal key={i}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer overflow-hidden group"
                onClick={() => setSelected(i)}
              >
                <div className={`${i === 0 || i === 5 ? "aspect-[16/10]" : "aspect-square"} overflow-hidden`}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="py-3">
                  <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">{img.category}</span>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors" onClick={() => setSelected(null)}>
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default GalleryPage;
