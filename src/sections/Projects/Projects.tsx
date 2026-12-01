import { motion } from "motion/react";
import "./Projects.css";
import {
  ArrowUpRight,
  Code2,
  Layers3,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "SMP IT Ash Shiddiqiyyah",
    category: "Web Development",
    description:
      "A school website designed to provide information about school profiles, educational programs, news, events, and digital services.",
    technologies: [
      "Laravel",
      "React",
      "TypeScript",
      "Inertia.js",
      "Tailwind CSS",
    ],
    type: "Website",
    status: "Development",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-neutral-50 px-6 py-28 dark:bg-[#151515] lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-blue-500">
              Selected works
            </span>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              My <span className="text-neutral-400 dark:text-neutral-500">Projects.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-neutral-500 dark:text-neutral-400">
              A collection of projects and creative work
              that reflects my learning journey and interests.
            </p>
          </div>

          <span className="text-sm text-neutral-400">
            01 — Featured Project
          </span>
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{ y: -7 }}
              className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#1c1c1c] dark:hover:border-blue-500/40"
            >

              {/* Project Preview */}
              <div className="project-preview relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#e9edf3] dark:bg-[#222a36]">

                <div className="absolute inset-0 opacity-40">
                  <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-400/30 blur-3xl" />
                  <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-400/30 blur-3xl" />
                </div>

                {/* Browser Mockup */}
                <div className="relative w-[85%] overflow-hidden rounded-xl border border-neutral-300/70 bg-white shadow-2xl shadow-black/10 transition-transform duration-700 group-hover:scale-[1.04] dark:border-white/10">

                  <div className="flex h-8 items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                    <span className="h-2 w-2 rounded-full bg-green-400" />

                    <div className="ml-3 h-3 w-1/2 rounded-full bg-neutral-200" />
                  </div>

                  <div className="p-5 sm:p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-900 text-[10px] font-bold text-white">
                          A
                        </div>

                        <span className="text-[9px] font-bold tracking-tight text-slate-800 sm:text-xs">
                          ASH SHIDDIQIYYAH
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <div className="h-1.5 w-8 rounded-full bg-slate-200" />
                        <div className="h-1.5 w-8 rounded-full bg-slate-200" />
                        <div className="h-1.5 w-8 rounded-full bg-slate-200" />
                      </div>
                    </div>

                    <div className="mt-8 grid grid-cols-2 items-center gap-4 sm:mt-12">
                      <div>
                        <div className="h-2 w-12 rounded-full bg-blue-500" />

                        <div className="mt-3 text-base font-bold leading-tight text-slate-800 sm:text-2xl">
                          Tempat Tumbuh,
                          <br />
                          Belajar &
                          <br />
                          Berprestasi.
                        </div>

                        <div className="mt-3 h-1 w-full rounded-full bg-slate-100" />
                        <div className="mt-1.5 h-1 w-4/5 rounded-full bg-slate-100" />

                        <div className="mt-4 h-5 w-16 rounded-full bg-blue-900 sm:h-7 sm:w-24" />
                      </div>

                      <div className="flex aspect-square items-center justify-center rounded-2xl bg-blue-100">
                        <Layers3
                          size={48}
                          className="text-blue-900 sm:size-16"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute right-5 top-5 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-[10px] font-medium text-slate-700 backdrop-blur">
                  {project.type}
                </div>
              </div>

              {/* Project Information */}
              <div className="p-6 sm:p-8">

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-blue-500">
                    PROJECT {project.number}
                  </span>

                  <span className="flex items-center gap-2 text-xs text-neutral-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    {project.status}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="shrink-0 text-neutral-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-500"
                  />
                </div>

                <p className="mt-4 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-600 dark:border-white/10 dark:text-neutral-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-2 border-t border-neutral-200 pt-5 text-xs text-neutral-400 dark:border-white/10">
                  <Code2 size={15} />
                  <span>{project.category}</span>
                </div>

              </div>
            </motion.article>
          ))}

          {/* Coming Soon Card */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-100/50 p-8 text-center dark:border-white/15 dark:bg-white/[0.02]"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
              <Layers3 size={25} />
            </div>

            <h3 className="mt-6 text-xl font-semibold">
              More projects coming soon.
            </h3>

            <p className="mt-3 max-w-xs text-sm leading-7 text-neutral-500 dark:text-neutral-400">
              More ideas, experiments, and creative work
              will be showcased here.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
