"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { submitContactForm, ContactFormState } from "@/app/actions/contact";

interface ProjectImage {
  src: string;
  alt: string;
}

interface Project {
  slug: string;
  title: string;
  location: string;
  category: string;
  area: string;
  scope: string;
  duration: string;
  desc: string;
  images: ProjectImage[];
}

export default function PortfolioGrid() {
  const projects: Project[] = [
    {
      slug: "vastral-villa",
      title: "The Vastral Villa",
      location: "Vastral, Ahmedabad",
      category: "Residential",
      area: "3,800 sq.ft.",
      scope: "Full Residential Interiors & Modular Woodwork",
      duration: "4.5 Months",
      desc: "A luxury 4BHK bungalow designed with premium veneer wall paneling, custom sliding wardrobes, and a modular kitchen. Centered around warmth and high functionality.",
      images: [
        { src: "/images/portfolio_project1.png", alt: "Modern living room designed by SP Creative in Vastral, Ahmedabad" },
        { src: "/images/service_residential.png", alt: "Bespoke veneer wood paneling and lighting details" },
        { src: "/images/about_story.png", alt: "Material palettes and timber woodwork layout" },
      ],
    },
    {
      slug: "executive-office-cabin",
      title: "Executive Office Cabin",
      location: "New RTO Road, Ahmedabad",
      category: "Commercial",
      area: "1,200 sq.ft.",
      scope: "Commercial Cabin & Workspace Design",
      duration: "2 Months",
      desc: "A modern corporate cabin featuring sleek glass partitions, custom oak desks, and false ceilings with integrated task lighting to maximize workspace focus.",
      images: [
        { src: "/images/portfolio_project2.png", alt: "Corporate office executive cabin setup" },
        { src: "/images/service_commercial.png", alt: "Minimalist workspace layout and acoustic ceiling panels" },
        { src: "/images/about_story.png", alt: "Floor plans and material selection guides" },
      ],
    },
    {
      slug: "jewellery-showroom",
      title: "Luxury Jewellery Showroom",
      location: "Ahmedabad",
      category: "Commercial",
      area: "1,800 sq.ft.",
      scope: "Commercial Retail Interior Design",
      duration: "3 Months",
      desc: "A luxury jewellery boutique featuring bespoke brass-trimmed display cabinets, premium wall cladding, and carefully calibrated ambient spot lighting to showcase fine details.",
      images: [
        { src: "/images/portfolio_project4.png", alt: "Bespoke display cases and custom counter designs" },
        { src: "/images/service_commercial.png", alt: "Warm accent wall paneling and indirect cove lighting" },
        { src: "/images/about_story.png", alt: "Store lighting blueprint and fixture specifications" },
      ],
    },
    {
      slug: "dining-kitchen-lounge",
      title: "Bespoke Dining Room & Kitchen",
      location: "Vastral, Ahmedabad",
      category: "Modular",
      area: "600 sq.ft.",
      scope: "Modular Kitchen & Dining Architecture",
      duration: "2 Months",
      desc: "A sleek modular kitchen with soft-close cabinets, quartz countertops, and a dining lounge utilizing fluted wooden panels and indirect warm cove lighting.",
      images: [
        { src: "/images/portfolio_project3.png", alt: "Matte finish modular kitchen setup" },
        { src: "/images/hero_home.png", alt: "Dining space visual connection to adjacent lounge" },
        { src: "/images/about_story.png", alt: "Cabinetry structure and hardware joint details" },
      ],
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Modular"];
  const [selectedCat, setSelectedCat] = useState("All");

  const filteredProjects = projects.filter((project) => {
    if (selectedCat === "All") return true;
    return project.category === selectedCat;
  });

  // Inline 2-field form state
  const [formState, setFormState] = useState<ContactFormState>({});
  const [pending, setPending] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setFormState({});

    const formData = new FormData(e.currentTarget);
    const result = await submitContactForm({}, formData);
    
    setFormState(result);
    setPending(false);

    if (result.success) {
      (e.target as HTMLFormElement).reset();
    }
  };

  return (
    <div className="w-full">
      {/* Category Filter Controls - Blueprint Tray Style */}
      <div className="flex justify-center mb-16">
        <div className="border border-brand-bg-light/10 p-1 bg-brand-bg-light/[0.02] flex flex-wrap justify-center rounded-none max-w-full">
          {categories.map((cat) => {
            const isActive = selectedCat === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold py-2 px-3 sm:py-3 sm:px-6 transition-all duration-300 rounded-none ${
                  isActive
                    ? "bg-brand-accent text-brand-bg-light font-bold"
                    : "text-brand-grey hover:text-brand-bg-light hover:bg-brand-bg-light/5"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Modern Portfolio Grid - Inline Carousels & In-Card Details */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Mid-Page Statement and 2-Field Inline Form - Double-Bezel Tray */}
      <section className="my-28 md:my-40 max-w-xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-serif text-2xl md:text-3xl font-light text-brand-bg-light mb-3">
            Let&apos;s bring your vision to life.
          </h2>
          <p className="text-brand-grey text-xs tracking-wide">
            Leave your contact details. Our design consultant will reach out to discuss your interior design brief.
          </p>
        </div>

        <div className="border border-brand-bg-light/10 p-2 bg-brand-bg-light/[0.02] rounded-none">
          <div className="bg-brand-bg-dark border border-brand-bg-light/10 p-6 md:p-8 rounded-none">
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Name Input */}
                <div className="flex-1 flex flex-col gap-2">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-brand-grey font-semibold">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="w-full bg-brand-bg-light/[0.03] border border-brand-bg-light/10 text-brand-bg-light px-4 py-3 text-xs focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder:text-brand-grey/40"
                  />
                  {formState.errors?.name && (
                    <span className="text-red-400 text-xs mt-1">{formState.errors.name}</span>
                  )}
                </div>

                {/* Phone Input */}
                <div className="flex-1 flex flex-col gap-2">
                  <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-brand-grey font-semibold">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="10-digit number"
                    className="w-full bg-brand-bg-light/[0.03] border border-brand-bg-light/10 text-brand-bg-light px-4 py-3 text-xs focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder:text-brand-grey/40"
                  />
                  {formState.errors?.phone && (
                    <span className="text-red-400 text-xs mt-1">{formState.errors.phone}</span>
                  )}
                </div>
              </div>

              {/* Submit Button in Button layout */}
              <div className="flex flex-col gap-3 mt-2">
                <button
                  type="submit"
                  disabled={pending}
                  className="group w-full inline-flex items-center justify-between bg-brand-accent hover:bg-brand-accent/90 text-brand-bg-light pl-6 pr-2 py-2 transition-all duration-300 rounded-none disabled:opacity-50 border border-brand-accent active:scale-98"
                >
                  {pending ? (
                    <span className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-semibold py-2">
                      <Loader2 className="animate-spin" size={14} />
                      Sending...
                    </span>
                  ) : (
                    <>
                      <span className="text-xs uppercase tracking-[0.15em] font-semibold py-2">Submit Inquiry</span>
                      <span className="w-8 h-8 flex items-center justify-center bg-white/10 text-white border-l border-white/15 transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </span>
                    </>
                  )}
                </button>
                {formState.success && (
                  <p className="text-brand-accent text-xs text-center leading-relaxed mt-2">
                    {formState.message}
                  </p>
                )}
                {formState.success === false && !formState.errors && (
                  <p className="text-red-400 text-xs text-center leading-relaxed mt-2">
                    {formState.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Client Testimonials Section - Editorial Blockquote */}
      <section className="py-12 border-t border-brand-bg-light/10 max-w-4xl mx-auto">
        <div className="relative border-l border-brand-accent pl-8 md:pl-12 py-4">
          {/* Accent watermarked quote */}
          <span className="absolute -left-2 top-0 text-serif text-8xl text-brand-accent/15 leading-none select-none block font-light pointer-events-none">
            “
          </span>
          <p className="text-serif text-xl md:text-2xl font-light text-brand-bg-light leading-relaxed italic mb-4 relative z-10">
            SP Creative Home Interior delivered our modular kitchen and woodwork precisely as drafted. Their attention to detail on the cabinet joints and veneer paneling is pristine.
          </p>
          <div className="text-xs uppercase tracking-[0.2em] text-brand-grey font-semibold mt-2">
            Karan Patel <span className="text-brand-accent">/</span> Vastral, Ahmedabad
          </div>
        </div>
      </section>
    </div>
  );
}

// Sub-component to manage individual card carousel state and render layout
function ProjectCard({ project }: { project: Project }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIdx((prev) => (prev + 1) % project.images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIdx((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div className="group border border-brand-bg-light/10 p-2 bg-brand-bg-light/[0.02] rounded-none flex flex-col justify-between h-full transition-spring hover:border-brand-accent/20 hover:bg-brand-bg-light/[0.04]">
      {/* 1. Image Carousel Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-bg-dark border border-brand-bg-light/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image
              src={project.images[currentIdx].src}
              alt={project.images[currentIdx].alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Carousel Controls */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 flex items-center justify-center bg-brand-bg-dark/75 hover:bg-brand-accent border border-brand-bg-light/10 text-brand-bg-light transition-all rounded-none duration-300 cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 flex items-center justify-center bg-brand-bg-dark/75 hover:bg-brand-accent border border-brand-bg-light/10 text-brand-bg-light transition-all rounded-none duration-300 cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight size={16} />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {project.images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.preventDefault();
                setCurrentIdx(i);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                currentIdx === i ? "bg-brand-accent w-3" : "bg-brand-bg-light/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 2. Project Details Panel */}
      <div className="p-6 flex flex-col gap-4 flex-grow bg-brand-bg-dark text-brand-bg-light border-t border-brand-bg-light/10">
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-serif text-xl font-light text-brand-bg-light leading-tight">
            {project.title}
          </h3>
          <span className="text-[9px] uppercase tracking-[0.25em] bg-brand-accent/10 border border-brand-accent/30 text-brand-accent px-2 py-0.5 font-semibold">
            {project.category}
          </span>
        </div>

        <p className="text-brand-grey text-xs md:text-sm leading-relaxed font-light">
          {project.desc}
        </p>

        {/* Metadata Parameters Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-brand-bg-light/5 pt-4 mt-2 text-xs">
          <div>
            <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Location</span>
            <span className="text-brand-bg-light/90 font-light">{project.location}</span>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Area Size</span>
            <span className="text-brand-bg-light/90 font-light">{project.area}</span>
          </div>
          <div className="col-span-2">
            <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Scope of Work</span>
            <span className="text-brand-bg-light/90 font-light leading-snug block">{project.scope}</span>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Timeline</span>
            <span className="text-brand-bg-light/90 font-light">{project.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
