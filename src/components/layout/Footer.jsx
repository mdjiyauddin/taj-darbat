import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, MessageCircle, Phone } from 'lucide-react';
export default function Footer() {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Cabins', path: '/cabins' },
    { name: 'About', path: '/about' },
    { name: 'Reserve', path: '/reserve' }
  ];

  return (
    <footer className="bg-obsidian border-t border-gold-true/10 pt-20 pb-10 px-6 md:px-12 lg:px-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div>
            <h3 className="font-accent text-xl text-gold-true tracking-widest">
              TAJ DABAR
            </h3>
            <p className="font-royal italic text-lg text-smoke mt-2">
              Azamgarh&apos;s proud heritage.
            </p>
            <p className="font-clean text-sm text-ash mt-4 leading-relaxed">
              Every detail handcrafted in warm walnut wood. A sanctuary of taste, family warmth, and fine hospitality in the heart of Uttar Pradesh.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-clean text-xs text-gold-deep tracking-[0.25em] uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group relative font-clean text-sm text-smoke hover:text-gold-bright transition-colors duration-300 inline-block py-1"
                  >
                    <span>{link.name}</span>
                    {/* Left-slide underline */}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-true transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Visit Us */}
          <div>
            <h4 className="font-clean text-xs text-gold-deep tracking-[0.25em] uppercase mb-6">
              Visit Us
            </h4>
            <p className="font-clean text-sm text-smoke leading-relaxed mb-4">
              Civil Lines, Near Harraiya Crossing,<br />
              Azamgarh, Uttar Pradesh 276001
            </p>
            <p className="font-clean text-sm text-smoke leading-relaxed mb-2">
              <strong>Hours:</strong> Mon–Sun 11:00 AM – 11:00 PM
            </p>
            <div className="space-y-2 mt-4">
              <a
                href="tel:+919999999999"
                className="flex items-center gap-2 font-clean text-sm text-smoke hover:text-gold-bright transition-colors duration-300"
              >
                <Phone className="w-4 h-4 text-gold-true" />
                <span>+91 99999 99999</span>
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-clean text-sm text-smoke hover:text-gold-bright transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4 text-veg" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h4 className="font-clean text-xs text-gold-deep tracking-[0.25em] uppercase mb-6">
              Follow Us
            </h4>
            <div className="flex items-center gap-5 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold-true/20 flex items-center justify-center text-smoke hover:text-gold-bright hover:border-gold-true/60 hover:shadow-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold-true/20 flex items-center justify-center text-smoke hover:text-gold-bright hover:border-gold-true/60 hover:shadow-gold transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold-true/20 flex items-center justify-center text-smoke hover:text-gold-bright hover:border-gold-true/60 hover:shadow-gold transition-all duration-300"
                aria-label="Find us on Google Maps"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
            <p className="font-clean text-xs text-ash">
              Tag us #TajDabar
            </p>
          </div>

        </div>

        {/* Footer Bottom copyright */}
        <div className="border-t border-gold-true/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-clean text-xs text-ash text-center md:text-left">
            © 2024 Taj Dabar, Azamgarh. All Rights Reserved.
          </p>
          <p className="font-clean text-[10px] text-ash/60 tracking-wider">
            HANDCRAFTED FROM WALNUT WOOD · VEG & NON-VEG CUISINE
          </p>
        </div>
      </div>
    </footer>
  );
}
