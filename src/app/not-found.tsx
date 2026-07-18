import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-brand-bg-light text-brand-bg-dark min-h-[100dvh] flex flex-col items-center justify-center px-4 text-center">
      <span className="text-serif text-8xl text-brand-accent/50 font-light block mb-4">
        404
      </span>
      <h1 className="text-serif text-3xl md:text-4xl font-light mb-4 text-brand-bg-dark">
        Page Not Found
      </h1>
      <p className="text-brand-grey text-sm md:text-base leading-relaxed mb-8 max-w-[40ch]">
        The spatial layout you are looking for does not exist or has been relocated within our studio directory.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-brand-bg-dark hover:bg-brand-accent hover:text-brand-bg-light text-brand-bg-light text-xs uppercase tracking-[0.15em] font-semibold px-6 py-4 transition-all duration-300 rounded-none"
      >
        Return to Home
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
