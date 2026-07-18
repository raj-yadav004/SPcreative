"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll bg change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  const [activeSection, setActiveSection] = useState("home");

  // Scroll Spy to highlight links dynamically on scroll
  useEffect(() => {
    if (pathname !== "/") return;
    const handleScroll = () => {
      const sections = ["home", "about", "services", "portfolio", "contact"];
      const scrollPosition = window.scrollY + 200; // nav offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const getLinkHref = (href: string) => {
    if (pathname === "/") {
      return href;
    }
    return `/${href}`;
  };

  // Check if current page is dark (Portfolio is dark)
  const isDarkPage = pathname.startsWith("/portfolio");

  // Determine if we should use light text color based on page theme and scroll status
  const useLightText = isOpen
    ? isDarkPage
    : (isDarkPage || (pathname === "/" && !scrolled));

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none transition-all duration-500">
        <div
          className={`pointer-events-auto w-[92%] max-w-[1300px] transition-all duration-500 rounded-none border flex items-center justify-between py-4 px-6 md:px-8 mt-6 ${
            isOpen
              ? isDarkPage
                ? "bg-brand-bg-dark border-brand-bg-light/10 text-brand-bg-light mt-0 w-full max-w-full"
                : "bg-brand-bg-light border-brand-bg-dark/5 text-brand-bg-dark mt-0 w-full max-w-full"
              : scrolled
              ? isDarkPage
                ? "bg-brand-bg-dark/90 backdrop-blur-md border-brand-bg-light/10 shadow-lg mt-4 w-[95%]"
                : "bg-brand-bg-light/95 backdrop-blur-md border-brand-bg-dark/10 shadow-md mt-4 w-[95%]"
              : isDarkPage
              ? "bg-brand-bg-dark/20 border-brand-bg-light/10 text-brand-bg-light"
              : "bg-brand-bg-light/20 border-brand-bg-dark/5 text-brand-bg-dark"
          }`}
        >

          {/* Logo */}
          <Link href={getLinkHref("#home")} className="flex items-center gap-3 group">
            <svg
              width="110"
              height="55"
              viewBox="0 0 160 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 group-hover:scale-[1.02]"
            >
              {/* House outline */}
              <path d="M 35,28 L 80,6 L 125,28" stroke="#C5A059" strokeWidth="1.5" fill="none" />
              <rect x="108" y="10" width="5" height="9" fill="#C5A059" /> {/* Chimney */}
              <rect x="75" y="15" width="10" height="9" stroke="#C5A059" strokeWidth="0.8" fill="none" /> {/* Window */}
              <line x1="80" y1="15" x2="80" y2="24" stroke="#C5A059" strokeWidth="0.5" />
              <line x1="75" y1="19.5" x2="85" y2="19.5" stroke="#C5A059" strokeWidth="0.5" />

              {/* Furniture Elements */}
              {/* Floor Lamp on left */}
              <line x1="25" y1="32" x2="25" y2="53" stroke="#C5A059" strokeWidth="0.8" />
              <polygon points="21,32 29,32 27,27 23,27" fill="#C5A059" />
              <line x1="20" y1="53" x2="30" y2="53" stroke="#C5A059" strokeWidth="1.2" />

              {/* Chair and Table on right */}
              {/* Chair */}
              <path d="M 132,41 L 141,43 L 143,49 L 132,49 Z" fill={useLightText ? "#F7F5F2" : "#0F0F0F"} opacity="0.8" />
              <line x1="133" y1="49" x2="131" y2="53" stroke={useLightText ? "#F7F5F2" : "#0F0F0F"} strokeWidth="0.8" />
              <line x1="142" y1="49" x2="144" y2="53" stroke={useLightText ? "#F7F5F2" : "#0F0F0F"} strokeWidth="0.8" />
              {/* Side table & vase */}
              <line x1="150" y1="42" x2="150" y2="53" stroke="#C5A059" strokeWidth="0.8" />
              <line x1="146" y1="42" x2="154" y2="42" stroke="#C5A059" strokeWidth="0.8" />
              <ellipse cx="150" cy="38" rx="1.5" ry="3" fill="#C5A059" />
              {/* Plant leaf */}
              <path d="M 150,35 Q 153,30 151,26" stroke="#C5A059" strokeWidth="0.6" fill="none" />

              {/* SP Monogram */}
              {/* 'S' Script in Gold */}
              <path d="M 57,25 C 52,25 45,29 45,37 C 45,49 67,43 67,54 C 67,59 60,63 54,63 C 48,63 44,59 43,54" stroke="#C5A059" strokeWidth="3" strokeLinecap="round" fill="none" />
              {/* 'P' Serif */}
              <path d="M 76,28 L 76,61 M 76,28 L 88,28 C 95,28 99,32 99,38 C 99,44 95,47 88,47 L 76,47" stroke={useLightText ? "#F7F5F2" : "#0F0F0F"} strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter" fill="none" />
              {/* P Serif Foot/Head bars */}
              <line x1="72" y1="28" x2="81" y2="28" stroke={useLightText ? "#F7F5F2" : "#0F0F0F"} strokeWidth="2.2" />
              <line x1="72" y1="61" x2="83" y2="61" stroke={useLightText ? "#F7F5F2" : "#0F0F0F"} strokeWidth="2.2" />

              {/* "Creative" Text */}
              <text x="80" y="69" fontFamily="var(--font-serif), 'Georgia', serif" fontSize="13" fontStyle="italic" fontWeight="bold" fill="#C5A059" textAnchor="middle">Creative</text>

              {/* "HOME INTERIOR" Text & Rules */}
              <line x1="12" y1="75" x2="42" y2="75" stroke={useLightText ? "#F7F5F2" : "#0F0F0F"} strokeWidth="0.6" opacity="0.4" />
              <text x="80" y="78" fontFamily="var(--font-sans), system-ui, sans-serif" fontSize="7" fontWeight="600" letterSpacing="1" fill={useLightText ? "#F7F5F2" : "#0F0F0F"} textAnchor="middle">HOME INTERIOR</text>
              <line x1="118" y1="75" x2="148" y2="75" stroke={useLightText ? "#F7F5F2" : "#0F0F0F"} strokeWidth="0.6" opacity="0.4" />
            </svg>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isLinkActive = pathname.startsWith("/portfolio")
                ? link.href === "#portfolio"
                : (pathname === "/" && `#${activeSection}` === link.href);

              return (
                <Link
                  key={link.name}
                  href={getLinkHref(link.href)}
                  className={`relative text-xs uppercase tracking-[0.15em] font-medium transition-colors py-2 ${
                    isLinkActive
                      ? "text-brand-accent font-semibold"
                      : useLightText
                      ? "text-brand-bg-light/75 hover:text-brand-bg-light"
                      : "text-brand-bg-dark/75 hover:text-brand-bg-dark"
                  }`}
                >
                  {link.name}
                  {isLinkActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Link
              href={getLinkHref("#contact")}
              className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-semibold px-5 py-3 transition-all duration-300 rounded-none border border-current hover:bg-brand-accent hover:border-brand-accent hover:text-brand-bg-light active:scale-98 ${
                useLightText
                  ? "text-brand-bg-light bg-transparent hover:text-brand-bg-dark"
                  : "text-brand-bg-dark bg-transparent hover:text-brand-bg-light"
              }`}
            >
              Book a Consultation
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 transition-colors ${
              useLightText ? "text-brand-bg-light" : "text-brand-bg-dark"
            }`}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed inset-0 z-45 pt-20 px-6 pb-8 md:hidden flex flex-col justify-between ${
              isDarkPage
                ? "bg-brand-bg-dark text-brand-bg-light"
                : "bg-brand-bg-light text-brand-bg-dark"
            }`}
          >
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, index) => {
                const isLinkActive = pathname.startsWith("/portfolio")
                  ? link.href === "#portfolio"
                  : (pathname === "/" && `#${activeSection}` === link.href);

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={getLinkHref(link.href)}
                      onClick={() => setIsOpen(false)}
                      className={`text-serif text-2xl tracking-wide block py-2 ${
                        isLinkActive ? "text-brand-accent font-semibold" : ""
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-6 border-t pt-6 border-current/10"
            >
              <div className="text-xs uppercase tracking-widest opacity-60">
                Let&apos;s build your space
              </div>
              <Link
                href={getLinkHref("#contact")}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between text-sm uppercase tracking-[0.15em] font-semibold p-4 rounded-none border border-current hover:bg-brand-accent hover:border-brand-accent hover:text-brand-bg-light ${
                  useLightText
                    ? "text-brand-bg-light bg-transparent"
                    : "text-brand-bg-dark bg-transparent"
                }`}
              >
                Book a Consultation
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
