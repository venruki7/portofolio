
import { motion } from "motion/react";
import {
  Code2,
  Palette,
  Video,
  Image,
  FileText,
  Monitor,
  Layers,
  Sparkles,
} from "lucide-react";

const skillGroups = [
  {
    category: "Development",
    number: "01",
    skills: [
      { name: "HTML & CSS", icon: Code2 },
      { name: "JavaScript", icon: Code2 },
      { name: "React", icon: Layers },
      { name: "TypeScript", icon: Code2 },
    ],
  },
  {
    category: "Design & Editing",
    number: "02",
    skills: [
      { name: "Adobe Photoshop", icon: Image },
      { name: "Canva", icon: Palette },
      { name: "CapCut", icon: Video },
    ],
  },
  {
    category: "Productivity",
    number: "03",
    skills: [
      { name: "Microsoft Word", icon: FileText },
      { name: "Computer Technology", icon: Monitor },
      { name: "Creative Thinking", icon: Sparkles },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-white px-6 py-28 dark:bg-[#101010] lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-blue-500">
            What I can do
          </span>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            My <span className="text-neutral-400 dark:text-neutral-500">Skills.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-neutral-500 dark:text-neutral-400">
            A collection of tools, technologies, and skills
            that I use while exploring and creating digital work.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-neutral-200 bg-neutral-50 p-7 transition-colors hover:border-blue-300 dark:border-white/10 dark:bg-[#181818] dark:hover:border-blue-500/40"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-widest text-neutral-400">
                  CATEGORY {group.number}
                </span>

                <Code2
                  size={19}
                  className="text-blue-500"
                />
              </div>

              <h3 className="mt-8 text-xl font-semibold">
                {group.category}
              </h3>

              <div className="mt-7 flex flex-wrap gap-3">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm transition-colors hover:border-blue-400 dark:border-white/10 dark:bg-[#202020]"
                    >
                      <Icon
                        size={16}
                        className="text-blue-500"
                      />

                      <span className="text-neutral-600 dark:text-neutral-300">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
