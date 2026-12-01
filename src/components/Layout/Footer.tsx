
import { ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white px-6 py-7 transition-colors duration-500 dark:border-white/10 dark:bg-[#101010] lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <a
          href="#home"
          className="text-2xl font-extrabold tracking-[-0.08em] text-neutral-900 dark:text-white"
        >
          aldo<span className="text-blue-500">.</span>
        </a>

        <p className="flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400">
          Made with
          <Heart size={14} className="fill-red-500 text-red-500" />
          by Aldo
        </p>

        <div className="flex items-center gap-5">
          <span className="text-sm text-neutral-500 dark:text-neutral-400">
            © {new Date().getFullYear()} Aldo.
          </span>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500 hover:text-white dark:border-white/10 dark:text-neutral-300"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
