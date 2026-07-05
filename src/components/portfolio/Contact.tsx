import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { z } from "zod";
import { SectionHeading } from "./SectionHeading";
import { personal } from "@/data/portfolio";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const info = [
  { icon: MapPin, label: "Location", value: personal.location, href: null },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: FaGithub, label: "GitHub", value: "@saifulislam", href: personal.socials.github },
  { icon: FaLinkedin, label: "LinkedIn", value: "in/saifulislam", href: personal.socials.linkedin },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) errs[issue.path[0] as string] = issue.message;
      setErrors(errs);
      setStatus("error");
      return;
    }
    setErrors({});
    setStatus("sent");
    (e.currentTarget as HTMLFormElement).reset();
    setTimeout(() => setStatus("idle"), 3500);
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's build <span className="text-gradient">something great</span></>}
          subtitle="Have a project in mind or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* Info cards */}
          <div className="grid gap-3 content-start">
            {info.map(({ icon: Icon, label, value, href }, i) => {
              const Wrap = (href ? "a" : "div") as "a" | "div";
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Wrap
                    {...(href ? { href, target: "_blank", rel: "noreferrer" } : {})}
                    className="glass card-glow flex items-center gap-4 rounded-2xl p-4"
                  >
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-accent">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                        {label}
                      </p>
                      <p className="truncate font-medium">{value}</p>
                    </div>
                  </Wrap>
                </motion.div>
              );
            })}
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            onSubmit={onSubmit}
            className="glass gradient-border rounded-3xl p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="name" label="Name" placeholder="Your name" error={errors.name} />
              <Field name="email" label="Email" type="email" placeholder="you@email.com" error={errors.email} />
            </div>
            <div className="mt-5">
              <Field name="subject" label="Subject" placeholder="What's this about?" error={errors.subject} />
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-muted-foreground">Message</label>
              <textarea
                name="message"
                rows={5}
                maxLength={1000}
                placeholder="Tell me about your project…"
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary/50 focus:bg-white/10"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground">
                {status === "sent" && <span className="text-accent">Thanks! I'll get back to you shortly.</span>}
              </p>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 font-medium text-white shadow-[0_10px_40px_-10px_var(--primary)] transition-transform hover:scale-105"
              >
                <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
                Send Message
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary/50 focus:bg-white/10"
      />
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
