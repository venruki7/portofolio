
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Globe,
} from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "For project inquiries and collaboration.",
    value: "aldoamanullah0316.com",
    href: "mailto:aldoamanullah0316@gmail.com",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Let's have a quick conversation.",
    value: "Contact via WhatsApp",
    href: "https://wa.me/6285719792536",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-neutral-50 px-6 py-28 transition-colors duration-500 dark:bg-[#141414] lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            Get in touch
          </span>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white md:text-6xl">
            Let's create something
            <span className="text-blue-500"> meaningful.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-lg">
            Have an idea, a project, or an opportunity?
            Feel free to reach out. I'm always open to
            connecting and exploring new possibilities.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;

            return (
              <motion.a
                key={method.title}
                href={method.href}
                target={method.title === "WhatsApp" ? "_blank" : undefined}
                rel={method.title === "WhatsApp" ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -5 }}
                className="group flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-7 transition-all duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 dark:border-white/10 dark:bg-[#1c1c1c] dark:hover:border-blue-500/40"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-500 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                      {method.title}
                    </h3>

                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      {method.description}
                    </p>

                    <span className="mt-3 inline-block text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {method.value}
                    </span>
                  </div>
                </div>

                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-neutral-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-500"
                />
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-neutral-200 pt-8 dark:border-white/10 md:flex-row md:items-center"
        >
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Prefer exploring my work first?
            </p>

            <a
              href="#projects"
              className="mt-2 inline-flex items-center gap-2 font-semibold text-neutral-900 transition-colors hover:text-blue-500 dark:text-white"
            >
              Explore my projects
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <Globe size={16} />
            Based in Indonesia
          </div>
        </motion.div>
      </div>
    </section>
  );
}
