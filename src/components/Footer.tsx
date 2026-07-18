"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  const getLinkHref = (href: string) => {
    if (pathname === "/") {
      return href;
    }
    return `/${href}`;
  };

  return (
    <footer className="bg-brand-bg-dark text-brand-bg-light border-t border-brand-bg-light/10 relative overflow-hidden">
      {/* Background ambient technical grid line */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-bg-light/10 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start mb-20">
          
          {/* Brand & Studio Statement (Spans 5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <svg
                width="110"
                height="55"
                viewBox="0 0 160 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* House outline */}
                <path d="M 35,28 L 80,6 L 125,28" stroke="#C5A059" strokeWidth="1.5" fill="none" />
                <rect x="108" y="10" width="5" height="9" fill="#C5A059" /> {/* Chimney */}
                <rect x="75" y="15" width="10" height="9" stroke="#C5A059" strokeWidth="0.8" fill="none" /> {/* Window */}
                <line x1="80" y1="15" x2="80" y2="24" stroke="#C5A059" strokeWidth="0.5" />
                <line x1="75" y1="19.5" x2="85" y2="19.5" stroke="#C5A059" strokeWidth="0.5" />

                {/* Furniture Elements */}
                <line x1="25" y1="32" x2="25" y2="53" stroke="#C5A059" strokeWidth="0.8" />
                <polygon points="21,32 29,32 27,27 23,27" fill="#C5A059" />
                <line x1="20" y1="53" x2="30" y2="53" stroke="#C5A059" strokeWidth="1.2" />

                <path d="M 132,41 L 141,43 L 143,49 L 132,49 Z" fill="#F7F5F2" opacity="0.8" />
                <line x1="133" y1="49" x2="131" y2="53" stroke="#F7F5F2" strokeWidth="0.8" />
                <line x1="142" y1="49" x2="144" y2="53" stroke="#F7F5F2" strokeWidth="0.8" />
                <line x1="150" y1="42" x2="150" y2="53" stroke="#C5A059" strokeWidth="0.8" />
                <line x1="146" y1="42" x2="154" y2="42" stroke="#C5A059" strokeWidth="0.8" />
                <ellipse cx="150" cy="38" rx="1.5" ry="3" fill="#C5A059" />
                <path d="M 150,35 Q 153,30 151,26" stroke="#C5A059" strokeWidth="0.6" fill="none" />

                {/* SP Monogram */}
                <path d="M 57,25 C 52,25 45,29 45,37 C 45,49 67,43 67,54 C 67,59 60,63 54,63 C 48,63 44,59 43,54" stroke="#C5A059" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M 76,28 L 76,61 M 76,28 L 88,28 C 95,28 99,32 99,38 C 99,44 95,47 88,47 L 76,47" stroke="#F7F5F2" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter" fill="none" />
                <line x1="72" y1="28" x2="81" y2="28" stroke="#F7F5F2" strokeWidth="2.2" />
                <line x1="72" y1="61" x2="83" y2="61" stroke="#F7F5F2" strokeWidth="2.2" />

                <text x="80" y="69" fontFamily="var(--font-serif), 'Georgia', serif" fontSize="13" fontStyle="italic" fontWeight="bold" fill="#C5A059" textAnchor="middle">Creative</text>

                <line x1="12" y1="75" x2="42" y2="75" stroke="#F7F5F2" strokeWidth="0.6" opacity="0.4" />
                <text x="80" y="78" fontFamily="var(--font-sans), system-ui, sans-serif" fontSize="7" fontWeight="600" letterSpacing="1" fill="#F7F5F2" textAnchor="middle">HOME INTERIOR</text>
                <line x1="118" y1="75" x2="148" y2="75" stroke="#F7F5F2" strokeWidth="0.6" opacity="0.4" />
              </svg>
            </Link>
            <p className="text-brand-grey text-sm max-w-sm leading-relaxed font-light">
              Crafting premium spaces in Ahmedabad. We specialize in luxury residential interiors, custom modular furniture, wooden paneling, false ceilings, and commercial office spaces.
            </p>
            
            {/* Monospace coordinates metadata */}
            <div className="font-mono text-[10px] text-brand-accent tracking-widest mt-4 uppercase">
              VASTRAL STUDIO // 23.0007° N, 72.6568° E
            </div>
          </div>
          
          {/* Quick Links Column (Spans 3 columns) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent">Studio</h3>
            <ul className="flex flex-col gap-3">
              {[
                { name: "Home", href: "#home" },
                { name: "About Studio", href: "#about" },
                { name: "Our Services", href: "#services" },
                { name: "Selected Portfolio", href: "#portfolio" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={getLinkHref(link.href)}
                    className="text-brand-grey hover:text-brand-bg-light text-sm transition-colors duration-300 font-light flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-accent scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Details Column (Spans 4 columns) */}          <div className="lg:col-span-4 flex flex-col gap-6">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent">Inquiries</h3>
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Office Location</span>
                <span className="text-sm text-brand-bg-light/90 leading-relaxed font-light block">
                  No - 6, Ganesh Park, Near Gopi Dairy, New RTO ROAD,<br />Opposite Hariji Park, Vastral, Ahmedabad - 382418
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 mt-2">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Email Inquiries</span>
                  <a href="mailto:info@spcreativehome.com" className="text-sm text-brand-bg-light hover:text-brand-accent transition-colors font-light">
                    info@spcreativehome.com
                  </a>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Call Us Direct</span>
                  <a href="tel:+919054792748" className="text-sm text-brand-bg-light hover:text-brand-accent transition-colors font-light">
                    +91 90547 92748
                  </a>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        
        {/* Large Aesthetic outline logo text in background */}
        <div className="border-t border-brand-bg-light/10 pt-12 mt-8 flex flex-col items-center select-none pointer-events-none">
          <div className="text-serif text-[8.5vw] font-light leading-none tracking-[0.3em] text-brand-bg-light/[0.03] uppercase">
            SP CREATIVE
          </div>
        </div>
        
        {/* Divider & Copyright */}
        <div className="border-t border-brand-bg-light/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-brand-grey tracking-wider uppercase font-mono">
          <p>© {new Date().getFullYear()} SP Creative Home Interior. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-brand-bg-light transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-bg-light transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
