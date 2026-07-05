import { motion } from "framer-motion";
import { Code2, Smartphone, Server, Zap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Counter } from "./Counter";
import { personal, stats } from "@/data/portfolio";

const highlights = [
  { icon: Code2, text: "4+ years of software engineering experience." },
  { icon: Smartphone, text: "Experienced in Android, iOS and Flutter." },
  { icon: Server, text: "Backend development with Spring Boot & Laravel." },
  { icon: Zap, text: "Fast learner — quickly adapts to new technologies." },
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title={<>Building things that <span className="text-gradient">just work</span></>}
          subtitle="A quick look at who I am and what I care about as an engineer."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="glass gradient-border card-glow relative overflow-hidden rounded-3xl p-8"
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
            <div className="mb-6 flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-2xl font-bold text-white shadow-[0_10px_30px_-10px_var(--primary)]">
                SI
              </div>
              <div>
                <p className="font-display text-xl font-semibold">{personal.name}</p>
                <p className="text-sm text-muted-foreground">Senior Software Engineer</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Passionate about building scalable and maintainable applications. I
              enjoy turning complex problems into simple, beautiful, and intuitive
              product experiences.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                  <p className="font-display text-2xl font-bold text-gradient">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, text }, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.08 }}
                className="glass card-glow rounded-2xl p-6"
              >
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-accent">
                  <Icon size={20} />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
