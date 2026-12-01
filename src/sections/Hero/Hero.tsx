import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Code, Camera } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20 lg:px-10"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute right-[-10%] top-[15%] h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 py-20 lg:grid-cols-2">

        {/* Text Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-sm text-neutral-500 dark:text-neutral-400">
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-3xl text-5xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Creative mind,
            <br />
            <span className="text-neutral-400 dark:text-neutral-500">
              digital creator.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 max-w-lg text-base leading-8 text-neutral-500 dark:text-neutral-400"
          >
            Halo, saya Aldo. Saya tertarik dengan dunia
            teknologi, desain, dan pengembangan digital.
            Saya senang menciptakan sesuatu yang sederhana,
            fungsional, dan menarik.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-3 rounded-full bg-neutral-900 px-7 py-4 text-sm font-medium text-white transition hover:bg-blue-600 dark:bg-white dark:text-black dark:hover:bg-blue-400"
            >
              Explore My Work
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-neutral-300 px-7 py-4 text-sm font-medium transition hover:border-blue-500 hover:text-blue-500 dark:border-white/20"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex items-center gap-5"
          >
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-neutral-400 transition hover:text-blue-500"
            >
              <Code size={20} />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-neutral-400 transition hover:text-blue-500"
            >
              <Camera size={20} />
            </a>
          </motion.div>
        </div>

        {/* Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-5 rounded-full border border-dashed border-neutral-300 dark:border-white/15"
          />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-[75%] w-[75%] items-center justify-center overflow-hidden rounded-[40%] border border-neutral-200 bg-neutral-100 dark:border-white/10 dark:bg-[#1a1a1a]"
          >
            <span className="text-8xl font-bold tracking-tighter text-neutral-300 dark:text-neutral-700">
              A.
            </span>
          </motion.div>

          <div className="absolute bottom-[12%] left-0 rounded-2xl border border-neutral-200 bg-white/90 px-5 py-3 shadow-xl shadow-black/5 backdrop-blur dark:border-white/10 dark:bg-[#1a1a1a]/90">
            <p className="text-xs text-neutral-400">Currently exploring</p>
            <p className="mt-1 text-sm font-medium">Design & Technology</p>
          </div>

          <div className="absolute right-0 top-[15%] flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#1a1a1a]">
            <span className="text-xl font-bold text-blue-500">✳</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-neutral-400 md:flex"
      >
        Scroll to explore
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}
