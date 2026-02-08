import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
                <span className="text-foreground font-display font-bold text-lg">P</span>
              </div>
              <div>
                <span className="font-display text-xl font-bold">Prestige</span>
                <span className="text-gold text-xs block -mt-1 tracking-[0.2em] uppercase">
                  Builders
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Building dreams into reality since 1995. Trusted by over 10,000 happy homeowners across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Projects", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    to="/"
                    className="text-sm text-primary-foreground/60 hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/60">
                <Phone className="w-4 h-4 text-gold" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/60">
                <Mail className="w-4 h-4 text-gold" />
                info@prestigebuilders.com
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/60">
                <MapPin className="w-4 h-4 text-gold mt-0.5" />
                123 Business Park, Lower Parel, Mumbai 400013
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Stay Updated</h4>
            <p className="text-sm text-primary-foreground/60 mb-4">
              Get the latest project updates and offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-lg bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 text-sm outline-none focus:ring-2 focus:ring-gold/50"
              />
              <button className="px-4 py-2.5 gold-gradient rounded-lg text-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/40">
            © 2026 Prestige Builders. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-primary-foreground/10 hover:bg-gold/20 transition-colors text-primary-foreground/60 hover:text-gold"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
