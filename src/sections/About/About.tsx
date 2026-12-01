
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Palette,
  Monitor,
} from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Development",
    description: "Building functional and modern digital experiences.",
  },
  {
    icon: Palette,
    title: "Creative Design",
    description: "Exploring visual design, editing, and creativity.",
  },
  {
    icon: Monitor,
    title: "Technology",
    description: "Learning and exploring new digital technologies.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-neutral-50 px-6 py-28 dark:bg-[#151515] lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-blue-500">
            Get to know me
          </span>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            About <span className="text-neutral-400 dark:text-neutral-500">Me.</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="max-w-xl text-2xl font-medium leading-relaxed sm:text-3xl">
              I enjoy turning ideas into meaningful digital experiences.
            </h3>

            <p className="mt-7 max-w-xl text-base leading-8 text-neutral-500 dark:text-neutral-400">
              I'm Aldo, a creative enthusiast with an interest in
              technology, web development, graphic design, and
              digital content creation.
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-neutral-500 dark:text-neutral-400">
              I believe that good digital experiences should not
              only look appealing but also be functional,
              intuitive, and easy to use. I'm always interested
              in learning new things and improving my skills.
            </p>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-2 border-b border-neutral-400 pb-2 text-sm font-medium transition hover:border-blue-500 hover:text-blue-500"
            >
              Let's work together
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          {/* Interests */}
          <div className="flex flex-col gap-4">
            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  whileHover={{ x: 6 }}
                  className="group flex items-start gap-5 rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#1c1c1c] dark:hover:border-blue-500/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
