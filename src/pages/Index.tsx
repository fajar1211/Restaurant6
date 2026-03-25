import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/hero-ramen.jpg";
import interiorImg from "@/assets/interior-booth.jpg";
import tonkotsuImg from "@/assets/tonkotsu-ramen.jpg";
import shoyuImg from "@/assets/shoyu-ramen.jpg";
import veganImg from "@/assets/vegan-ramen.jpg";
import spicyImg from "@/assets/spicy-ramen.jpg";

const marqueeItems = [
  "TONKOTSU", "·", "SHOYU", "·", "MISO", "·", "TANTANMEN", "·", "VEGAN", "·",
  "SOLO BOOTH", "·", "HANDMADE NOODLES", "·", "48-HOUR BROTH", "·",
  "TONKOTSU", "·", "SHOYU", "·", "MISO", "·", "TANTANMEN", "·", "VEGAN", "·",
  "SOLO BOOTH", "·", "HANDMADE NOODLES", "·", "48-HOUR BROTH", "·",
];

const featuredBowls = [
  { name: "Tonkotsu Classic", desc: "48-hour pork bone broth, chashu, ajitama", img: tonkotsuImg },
  { name: "Shoyu Heritage", desc: "Clear soy-based broth, bamboo shoots, nori", img: shoyuImg },
  { name: "Tantanmen Fire", desc: "Spicy sesame broth, ground pork, bok choy", img: spicyImg },
  { name: "Garden Miso", desc: "Plant-based miso, tofu, corn, mushrooms", img: veganImg },
];

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <img src={heroImg} alt="Signature ramen bowl" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xs tracking-[0.4em] uppercase text-primary mb-6"
          >
            Solo Ramen Booth Experience
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6"
          >
            <span className="text-gold-gradient">Connective</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-muted-foreground text-lg md:text-xl max-w-lg mb-10"
          >
            Pure flavor. Zero distractions. An intimate ramen ritual crafted for the solo diner.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <Link
              to="/reservations"
              className="bg-gold-gradient text-primary-foreground px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:opacity-90 transition-opacity"
            >
              Reserve Your Booth
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* Infinite Marquee */}
      <section className="border-y border-border py-5 overflow-hidden bg-jet">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} className={`whitespace-nowrap mx-4 text-sm tracking-[0.3em] uppercase ${item === "·" ? "text-primary" : "text-muted-foreground"}`}>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Bowls */}
      <section className="section-padding max-w-7xl mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Our Craft</p>
            <h2 className="font-display text-4xl md:text-5xl">Signature Bowls</h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredBowls.map((bowl, i) => (
            <SectionReveal key={bowl.name}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden bg-card border border-border"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={bowl.img}
                    alt={bowl.name}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl mb-2">{bowl.name}</h3>
                  <p className="text-sm text-muted-foreground">{bowl.desc}</p>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal className="text-center mt-12">
          <Link to="/menu" className="inline-flex items-center gap-2 text-primary text-sm tracking-[0.2em] uppercase hover:gap-4 transition-all">
            Explore Full Menu <ArrowRight size={16} />
          </Link>
        </SectionReveal>
      </section>

      {/* Concept Preview */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative aspect-[16/10] lg:aspect-auto">
            <img src={interiorImg} alt="Solo dining booth interior" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center section-padding bg-jet">
            <SectionReveal>
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">The Solo Booth</p>
              <h2 className="font-display text-3xl md:text-4xl mb-6">
                An Intimate Ritual
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Inspired by Ichiran's legendary solo dining concept, each private booth creates
                a sanctuary of focus. Wooden partitions, bamboo curtains, and soft Japanese jazz
                envelop you in tranquility.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                No phones. No small talk. Just you and a bowl of perfection.
              </p>
              <Link to="/concept" className="text-primary text-sm tracking-[0.2em] uppercase inline-flex items-center gap-2 hover:gap-4 transition-all">
                Discover the Experience <ArrowRight size={16} />
              </Link>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <SectionReveal>
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">Begin Your Journey</p>
          <h2 className="font-display text-4xl md:text-5xl mb-8">
            Your Booth Awaits
          </h2>
          <Link
            to="/reservations"
            className="inline-block bg-gold-gradient text-primary-foreground px-10 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:opacity-90 transition-opacity animate-pulse-glow"
          >
            Make a Reservation
          </Link>
        </SectionReveal>
      </section>
    </main>
  );
};

export default Index;
