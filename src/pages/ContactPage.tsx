import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import interiorImg from "@/assets/interior-booth.jpg";

const ContactPage = () => {
  return (
    <main>
      <section className="relative h-[60vh] w-full overflow-hidden">
        <img src={interiorImg} alt="Contact hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl mb-4">Contact</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Questions, private events, or just want to say hello — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-12 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <SectionReveal>
            <div className="space-y-10">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h3 className="font-display text-lg mb-1">Location</h3>
                  <p className="text-muted-foreground text-sm">123 Ramen Lane, Shibuya District<br />Tokyo, Japan 150-0002</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h3 className="font-display text-lg mb-1">Phone</h3>
                  <p className="text-muted-foreground text-sm">+81 3-1234-5678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h3 className="font-display text-lg mb-1">Email</h3>
                  <p className="text-muted-foreground text-sm">hello@connective-ramen.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1 shrink-0" size={20} />
                <div>
                  <h3 className="font-display text-lg mb-1">Hours</h3>
                  <div className="text-muted-foreground text-sm space-y-1">
                    <p>Monday — Thursday: 11:00 AM — 10:00 PM</p>
                    <p>Friday — Saturday: 11:00 AM — 11:30 PM</p>
                    <p>Sunday: 12:00 PM — 9:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div>
                <h3 className="font-display text-lg mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
                    { icon: MapPin, href: "https://maps.google.com", label: "Google Maps" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                      className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Contact Form */}
          <SectionReveal>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Name</label>
                <input type="text" className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors" />
              </div>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Email</label>
                <input type="email" className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors" />
              </div>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Subject</label>
                <input type="text" className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors" />
              </div>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">Message</label>
                <textarea rows={5} className="w-full bg-card border border-border px-4 py-3 text-foreground focus:border-primary outline-none transition-colors resize-none" />
              </div>
              <button type="submit" className="w-full bg-gold-gradient text-primary-foreground py-4 text-xs tracking-[0.2em] uppercase font-medium hover:opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </SectionReveal>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="w-full h-[400px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.7479754683745!2d139.69867531525882!3d35.65858598019932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b563b00109f%3A0x337328def1e2ab26!2sShibuya%2C%20Tokyo%2C%20Japan!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Connective Ramen Location"
        />
      </section>
    </main>
  );
};

export default ContactPage;
