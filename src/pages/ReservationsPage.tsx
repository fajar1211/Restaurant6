import { useState } from "react";
import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";
import interiorImg from "@/assets/interior-booth.jpg";

const ReservationsPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <img src={interiorImg} alt="Interior" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-center pb-12 px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Secure Your Spot</p>
            <h1 className="font-display text-5xl md:text-6xl">Reservations</h1>
          </motion.div>
        </div>
      </section>

      <section className="section-padding max-w-2xl mx-auto">
        {submitted ? (
          <SectionReveal className="text-center">
            <div className="border border-primary/30 p-12">
              <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Confirmed</p>
              <h2 className="font-display text-3xl mb-4">Your Booth Awaits</h2>
              <p className="text-muted-foreground">We've received your reservation. A confirmation will be sent to your email shortly.</p>
            </div>
          </SectionReveal>
        ) : (
          <SectionReveal>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Full Name</label>
                  <input required type="text" className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Email</label>
                  <input required type="email" className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Date</label>
                  <input required type="date" className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Time</label>
                  <select required className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors">
                    <option value="">Select time</option>
                    {["11:00 AM","11:30 AM","12:00 PM","12:30 PM","1:00 PM","1:30 PM","5:00 PM","5:30 PM","6:00 PM","6:30 PM","7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM"].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Number of Booths</label>
                <select required className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors">
                  {[1,2,3,4,5].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? "Booth" : "Booths"}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Special Requests</label>
                <textarea rows={3} className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors resize-none" placeholder="Dietary restrictions, celebrations, etc." />
              </div>
              <button type="submit" className="w-full bg-gold-gradient text-primary-foreground py-4 text-xs tracking-[0.2em] uppercase font-medium hover:opacity-90 transition-opacity">
                Confirm Reservation
              </button>
            </form>
          </SectionReveal>
        )}
      </section>
    </main>
  );
};

export default ReservationsPage;
