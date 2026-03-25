import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-jet border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl tracking-[0.3em] text-primary uppercase mb-4">
              Connective
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Solo ramen booth experience. Pure flavor, zero distractions.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-foreground mb-6">Navigate</h4>
            <div className="flex flex-col gap-3">
              {["Menu", "Concept", "Gallery", "Reservations", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-foreground mb-6">Hours</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Mon — Thu: 11:00 AM — 10:00 PM</p>
              <p>Fri — Sat: 11:00 AM — 11:30 PM</p>
              <p>Sunday: 12:00 PM — 9:00 PM</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-foreground mb-6">Follow Us</h4>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Youtube size={18} />
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <MapPin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-xs text-muted-foreground tracking-widest">
            © 2026 CONNECTIVE RAMEN. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
