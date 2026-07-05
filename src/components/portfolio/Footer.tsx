import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { personal } from "@/data/portfolio";

export function Footer() {
  const socials = [
    { icon: FaGithub, href: personal.socials.github, label: "GitHub" },
    { icon: FaLinkedin, href: personal.socials.linkedin, label: "LinkedIn" },
    { icon: FaFacebook, href: personal.socials.facebook, label: "Facebook" },
  ];

  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} <span className="text-gradient font-semibold">{personal.name}</span>. Crafted with care.
        </p>

        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="glass grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-accent"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-[0_0_20px_-6px_var(--primary)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
