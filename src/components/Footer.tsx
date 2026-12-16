import { Link } from "react-router";
import Icon from "./Icon";
import { pages } from "./Nav";
import { scrollToTarget } from "../lib/scroll";
import { footerProjects, me, socials } from "../data";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-32 overflow-hidden border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-16 md:px-10 md:pt-16 md:pb-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-sm md:grid-cols-4">
          <div>
            <p className="text-white/40">Pages</p>
            <ul className="mt-4 space-y-2">
              {pages.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="text-white/70 transition hover:text-white">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white/40">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {socials
                .filter((s) => s.icon !== "mail")
                .map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-white/70 transition hover:text-white"
                    >
                      {s.label}
                      <Icon
                        name="arrow-up-right"
                        className="size-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <p className="text-white/40">Featured</p>
            <ul className="mt-4 space-y-2">
              {footerProjects.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/projects?open=${p.id}`}
                    className="text-white/70 transition hover:text-white"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="group inline-flex items-center gap-2 text-white/70 transition hover:text-white"
            >
              Back to top
              <span className="grid size-9 place-items-center rounded-full border border-white/15 transition group-hover:-translate-y-1 group-hover:border-white/40">
                <Icon name="arrow-up" className="size-4" />
              </span>
            </button>
            <p className="mt-6 text-white/45">Based in {me.location}</p>
            <p className="mt-1 text-white/35">
              © {new Date().getFullYear()} {me.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
