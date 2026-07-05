import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title={<>Where I've <span className="text-gradient">shipped</span></>}
          subtitle="A timeline of roles where I've built, shipped, and improved software at scale."
        />

        <div className="relative">
          {/* line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent md:left-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <motion.article
                  key={exp.company}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  className={`relative md:grid md:grid-cols-2 md:gap-10 ${
                    left ? "" : "md:[&>*:first-child]:col-start-2"
                  }`}
                >
                  {/* dot */}
                  <div className="absolute left-4 top-6 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_20px_var(--primary)] md:left-1/2" />

                  <div
                    className={`ml-12 md:ml-0 ${
                      left ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"
                    }`}
                  >
                    <div className="glass card-glow inline-block rounded-2xl p-6 text-left">
                      <div className="mb-2 flex items-center gap-2 text-accent">
                        <Briefcase size={16} />
                        <span className="font-mono text-xs uppercase tracking-wider">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold">{exp.role}</h3>
                      <p className="mb-4 text-sm text-muted-foreground">{exp.company}</p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {exp.points.map((p) => (
                          <li key={p} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
