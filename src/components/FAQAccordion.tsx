"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQAccordion() {
  const faqs: FAQItem[] = [
    {
      question: "What is the typical timeline for a residential project?",
      answer:
        "A standard luxury residential interior project takes between 4 to 6 months. This includes 4 to 6 weeks for spatial layouts, material selection, and detailed 3D designs, followed by 12 to 18 weeks for on-site civil work, carpentry, and electrical turnkey execution.",
    },
    {
      question: "Do you handle procurement of modular furniture and materials?",
      answer:
        "Yes, we operate on a turnkey basis. We design, procure, and install all custom architectural elements, modular kitchens, wardrobes, and furniture. We coordinate directly with selected marble vendors, carpenters, and lighting suppliers to maintain execution quality.",
    },
    {
      question: "Can I choose my own sub-contractors for site execution?",
      answer:
        "While we prefer using our verified, in-house execution teams to guarantee the design precision and timing, we are open to working with your preferred contractors, provided they align with our project schedules and drawings.",
    },
    {
      question: "What are your interior design fees?",
      answer:
        "Our fees are calculated either on a square-footage layout rate or as a percentage of the total project execution cost, depending on the scale and scope of the commission. We present detailed breakdown estimates during our initial discovery stage.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="border border-brand-bg-dark/10 bg-brand-bg-light rounded-none transition-colors duration-300"
          >
            <button
              onClick={() => toggleFAQ(idx)}
              className="w-full text-left p-6 flex justify-between items-center gap-4 text-brand-bg-dark hover:text-brand-accent transition-colors"
              aria-expanded={isOpen}
            >
              <span className="text-serif text-lg font-medium leading-snug">
                {faq.question}
              </span>
              <span className="flex-shrink-0 text-brand-accent">
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-0 text-sm text-brand-grey leading-relaxed border-t border-brand-bg-dark/5">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
