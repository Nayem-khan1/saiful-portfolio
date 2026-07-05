import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { education } from "@/data/portfolio";

export function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Education"
          title={<>Academic <span className="text-gradient">background</span></>}
        />

        <div className="relative">
          <div className="absolute left-6 top-2 h-full w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent" />
          <div className="space-y-6">
            {education.map((e, i) => (
              <motion.div
                key={e.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06 }}
                className="glass card-glow relative ml-16 rounded-2xl p-6"
              >
                <div className="absolute -left-[52px] top-6 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-primary to-accent text-white shadow-[0_0_20px_-4px_var(--primary)]">
                  <GraduationCap size={18} />
                </div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{e.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{e.degree}</h3>
                <p className="text-sm text-muted-foreground">{e.school}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
