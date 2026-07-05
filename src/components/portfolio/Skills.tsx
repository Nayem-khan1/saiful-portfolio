import { motion } from "framer-motion";
import { Code, Layers, GitBranch, Wrench } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { skills } from "@/data/portfolio";

const icons = {
  Languages: Code,
  Frameworks: Layers,
  Architecture: GitBranch,
  Tools: Wrench,
} as const;

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title={<>My <span className="text-gradient">technical toolkit</span></>}
          subtitle="Languages, frameworks, patterns and tools I use to ship production-grade software."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {(Object.keys(skills) as Array<keyof typeof skills>).map((group, gi) => {
            const Icon = icons[group];
            return (
              <motion.div
                key={group}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: gi * 0.08 }}
                className="glass card-glow rounded-3xl p-7"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-xl font-semibold">{group}</h3>
                </div>
                <ul className="space-y-4">
                  {skills[group].map((s) => (
                    <li key={s.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-foreground">{s.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">{s.level}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
