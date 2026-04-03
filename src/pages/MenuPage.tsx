import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/hero-ramen.jpg";
import tonkotsuImg from "@/assets/tonkotsu-ramen.jpg";
import shoyuImg from "@/assets/shoyu-ramen.jpg";
import veganImg from "@/assets/vegan-ramen.jpg";
import spicyImg from "@/assets/spicy-ramen.jpg";

const ramenMenu = [
  {
    name: "Tonkotsu Classic",
    price: "$18",
    desc: "Rich 48-hour pork bone broth, house chashu, ajitama egg, nori, scallions, black garlic oil.",
    img: tonkotsuImg,
    spice: "Mild",
  },
  {
    name: "Shoyu Heritage",
    price: "$17",
    desc: "Clear soy-based dashi broth, bamboo shoots, nori, menma, soft-boiled egg, yuzu zest.",
    img: shoyuImg,
    spice: "None",
  },
  {
    name: "Tantanmen Fire",
    price: "$19",
    desc: "Spicy sesame broth, Sichuan ground pork, bok choy, chili oil, toasted sesame seeds.",
    img: spicyImg,
    spice: "Hot",
  },
  {
    name: "Garden Miso (Vegan)",
    price: "$16",
    desc: "Plant-based white miso broth, silken tofu, sweet corn, bean sprouts, shimeji mushrooms.",
    img: veganImg,
    spice: "Mild",
  },
];

const sides = [
  { name: "Gyoza (6 pcs)", price: "$8", desc: "Pan-fried pork or vegetable dumplings" },
  { name: "Karaage", price: "$9", desc: "Japanese-style fried chicken with yuzu mayo" },
  { name: "Edamame", price: "$5", desc: "Steamed with Maldon sea salt" },
  { name: "Chashu Rice Bowl", price: "$10", desc: "Torched pork belly over steamed rice" },
];

const drinks = [
  { name: "Japanese Beer (Draft)", price: "$7" },
  { name: "Hot Sake", price: "$9" },
  { name: "Yuzu Lemonade", price: "$5" },
  { name: "Matcha Latte", price: "$6" },
  { name: "Ramune Soda", price: "$4" },
];

const MenuPage = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <img src={heroImg} alt="Ramen menu hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Our Offerings</p>
          <h1 className="font-display text-5xl md:text-6xl mb-4">The Menu</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Each bowl is a meditation — handmade noodles, hours-long broths, and toppings crafted with intention.
          </p>
        </div>
      </section>

      {/* Ramen */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 pb-24">
        <SectionReveal>
          <h2 className="font-display text-3xl mb-12 text-center">Ramen</h2>
        </SectionReveal>
        <div className="space-y-12">
          {ramenMenu.map((item, i) => (
            <SectionReveal key={item.name}>
              <div className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}>
                <div className="w-full md:w-1/2 overflow-hidden">
                  <img src={item.img} alt={item.name} loading="lazy" width={1024} height={1024}
                    className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="w-full md:w-1/2 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-2xl">{item.name}</h3>
                    <span className="text-primary font-display text-xl">{item.price}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Spice Level:</span>
                    <span className="text-xs tracking-[0.2em] uppercase text-primary">{item.spice}</span>
                  </div>
                  <p className="text-xs text-muted-foreground italic">Custom spice level available upon request (1-10)</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Sides & Drinks */}
      <section className="bg-jet section-padding">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <SectionReveal>
            <h2 className="font-display text-3xl mb-8">Sides</h2>
            <div className="space-y-6">
              {sides.map((s) => (
                <div key={s.name} className="flex justify-between items-start border-b border-border pb-4">
                  <div>
                    <h4 className="font-display text-lg">{s.name}</h4>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                  <span className="text-primary font-display">{s.price}</span>
                </div>
              ))}
            </div>
          </SectionReveal>
          <SectionReveal>
            <h2 className="font-display text-3xl mb-8">Drinks</h2>
            <div className="space-y-6">
              {drinks.map((d) => (
                <div key={d.name} className="flex justify-between items-center border-b border-border pb-4">
                  <h4 className="font-display text-lg">{d.name}</h4>
                  <span className="text-primary font-display">{d.price}</span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default MenuPage;
