"use client";

import { useState } from "react";
import { Loader2, ArrowRight } from "lucide-react";
import { submitContactForm, ContactFormState } from "@/app/actions/contact";

export default function ContactForm() {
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
    <div className="border border-brand-bg-dark/10 p-2 bg-brand-bg-dark/5 rounded-none">
      <div className="bg-brand-bg-light border border-brand-bg-dark/10 p-6 md:p-10 rounded-none shadow-sm">
        <h2 className="text-serif text-2xl font-light text-brand-bg-dark mb-6">
          Request a Consultation
        </h2>

        {formState.success ? (
          <div className="bg-brand-accent/10 border border-brand-accent/30 p-6 text-brand-bg-dark text-sm leading-relaxed mb-6 rounded-none">
            <p className="font-semibold text-brand-accent mb-2">Message Sent Successfully</p>
            <p>{formState.message}</p>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
            {formState.success === false && !formState.errors && (
              <div className="bg-red-500/10 border border-red-500/30 p-4 text-red-500 text-xs rounded-none">
                {formState.message}
              </div>
            )}

            {/* Name Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs uppercase tracking-widest text-brand-bg-dark font-semibold">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="e.g. Rajesh Patel"
                className="w-full bg-transparent border border-brand-bg-dark/20 text-brand-bg-dark px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder:text-brand-grey/50"
              />
              {formState.errors?.name && (
                <span className="text-red-500 text-xs mt-1 font-medium">{formState.errors.name}</span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-xs uppercase tracking-widest text-brand-bg-dark font-semibold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="10-digit number"
                  className="w-full bg-transparent border border-brand-bg-dark/20 text-brand-bg-dark px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder:text-brand-grey/50"
                />
                {formState.errors?.phone && (
                  <span className="text-red-500 text-xs mt-1 font-medium">{formState.errors.phone}</span>
                )}
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-brand-bg-dark font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="hello@example.com"
                  className="w-full bg-transparent border border-brand-bg-dark/20 text-brand-bg-dark px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder:text-brand-grey/50"
                />
                {formState.errors?.email && (
                  <span className="text-red-500 text-xs mt-1 font-medium">{formState.errors.email}</span>
                )}
              </div>
            </div>

            {/* Project Type Selection */}
            <div className="flex flex-col gap-2">
              <label htmlFor="projectType" className="text-xs uppercase tracking-widest text-brand-bg-dark font-semibold">
                Project Category
              </label>
              <select
                id="projectType"
                name="projectType"
                className="w-full bg-transparent border border-brand-bg-dark/20 text-brand-bg-dark px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors rounded-none"
              >
                <option value="Residential">Residential Interiors</option>
                <option value="Commercial">Commercial/Office Interiors</option>
                <option value="Modular">Modular Kitchen & Wardrobes</option>
                <option value="Turnkey">Turnkey Execution Only</option>
                <option value="Consultation">Design Consultation</option>
              </select>
            </div>

            {/* Message Field */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs uppercase tracking-widest text-brand-bg-dark font-semibold">
                Project Description
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your space (requirements, timeline, location, etc.)"
                className="w-full bg-transparent border border-brand-bg-dark/20 text-brand-bg-dark px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder:text-brand-grey/50 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className="group w-full inline-flex items-center justify-between bg-brand-bg-dark hover:bg-brand-accent hover:text-brand-bg-light text-brand-bg-light pl-6 pr-2 py-2 transition-all duration-300 rounded-none disabled:opacity-50 mt-2 border border-brand-bg-dark hover:border-brand-accent active:scale-98"
            >
              {pending ? (
                <span className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-semibold py-2">
                  <Loader2 className="animate-spin" size={14} />
                  Sending Inquiry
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
          </form>
        )}
      </div>
    </div>
  );
}
