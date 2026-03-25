import SectionReveal from "@/components/SectionReveal";
import { motion } from "framer-motion";
import interiorImg from "@/assets/interior-booth.jpg";
import chefImg from "@/assets/chef-preparation.jpg";

const features = [
  { title: "Private Solo Booths", desc: "Individual wooden partitions with bamboo curtains ensure complete privacy. Your personal sanctuary for savoring every sip." },
  { title: "48-Hour Bone Broth", desc: "Our tonkotsu broth simmers for two full days, extracting deep umami flavors that define the Connective experience." },
  { title: "Handmade Noodles Daily", desc: "Fresh noodles made every morning — choose your firmness from kata (firm) to yawa (soft)." },
  { title: "Custom Spice Levels", desc: "From mild comfort to volcanic intensity, personalize your heat on a scale of 1 to 10." },
  { title: "Japanese Jazz Ambiance", desc: "Curated lo-fi jazz playlist creates a meditative atmosphere. No loud chatter, no distractions." },
  { title: "Precision Service", desc: "Order via tablet, served through a sliding window. Minimal interaction, maximum focus on flavor." },
];

const ConceptPage = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden">
        <img src={interiorImg} alt="Solo booth interior" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-center pb-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">The Philosophy</p>
            <h1 className="font-display text-5xl md:text-6xl">The Solo Booth</h1>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding max-w-4xl mx-auto text-center">
        <SectionReveal>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
            In a world of constant noise, Connective creates space for solitude.
            Our Ichiran-inspired solo booths remove every distraction between you and your bowl.
          </p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            This is not loneliness — this is intentional presence.
            A ritual of flavor, texture, and aroma experienced without interruption.
          </p>
        </SectionReveal>
      </section>

      {/* Features Grid */}
      <section className="section-padding bg-jet">
        <div className="max-w-6xl mx-auto">
          <SectionReveal className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">What Sets Us Apart</p>
            <h2 className="font-display text-4xl">The Experience</h2>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <SectionReveal key={f.title}>
                <div className="border border-border p-8 hover:border-primary/30 transition-colors duration-500 h-full">
                  <span className="text-primary font-display text-3xl opacity-30">0{i + 1}</span>
                  <h3 className="font-display text-xl mt-4 mb-3">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chef section */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex items-center section-padding">
          <SectionReveal>
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">The Craft</p>
            <h2 className="font-display text-3xl md:text-4xl mb-6">Mastery in Every Strand</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our head chef trained for over a decade in Fukuoka's finest ramen houses.
              Every bowl carries the weight of tradition and the spark of innovation.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From selecting the finest pork bones to hand-pulling noodles at dawn,
              craftsmanship is not an act here — it is a way of life.
            </p>
          </SectionReveal>
        </div>
        <div className="aspect-[16/10] lg:aspect-auto">
          <img src={chefImg} alt="Chef preparing handmade noodles" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover" />
        </div>
      </section>
    </main>
  );
};

export default ConceptPage;
