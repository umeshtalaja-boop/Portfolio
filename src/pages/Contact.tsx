import { useState, type ChangeEvent } from "react";
import { motion } from "motion/react";
import CopyEmail from "../components/CopyEmail";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import Dock from "../components/fx/Dock";
import { easeOut } from "../lib/ease";
import { me, socials } from "../data";

function Field({
  id,
  label,
  type = "text",
  multiline = false,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  multiline?: boolean;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const base =
    "peer w-full rounded-2xl border border-white/10 bg-ink/50 px-5 pt-7 pb-3 text-white transition-colors placeholder:text-transparent focus:border-white/50 focus:outline-none";
  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          required
          rows={6}
          placeholder={label}
          value={value}
          onChange={onChange}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          id={id}
          required
          type={type}
          placeholder={label}
          value={value}
          onChange={onChange}
          className={base}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-2.5 left-5 text-xs text-white/45 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-white/70"
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const set =
    (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  return (
    <>
      <PageHeader
        title="Let's"
        accent="talk"
        intro="Open to internships, collaborations and interesting problems. Write a note below, email me directly, or find me on GitHub, LinkedIn, LeetCode and GeeksforGeeks."
        interest="I'm especially keen on backend and applied AI work: scalable APIs, real-time systems, LLM applications and retrieval. If you're building something in that space, I'd like to hear about it."
      />
      <section className="px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <motion.div
            className="min-w-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: easeOut }}
          >
            <p className="text-sm text-white/45">Email</p>
            <a
              href={`mailto:${me.email}`}
              className="font-display mt-2 block text-[1.3rem] break-all text-white transition hover:text-white/70 sm:text-3xl md:text-5xl"
            >
              {me.email}
            </a>
            <div className="mt-6">
              <CopyEmail />
            </div>

            <p className="mt-14 text-sm text-white/45">Find me on</p>
            <div className="mt-5">
              <Dock items={socials} />
            </div>

            <p className="mt-14 text-white/60">Based in {me.location}.</p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8, ease: easeOut }}
            onSubmit={(e) => {
              e.preventDefault();
              setSending(true);
              const subject = encodeURIComponent(`Hello from ${form.name}`);
              const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`);
              window.location.href = `mailto:${me.email}?subject=${subject}&body=${body}`;
              setTimeout(() => setSending(false), 1800);
            }}
            className="liquid-glass space-y-4 rounded-[2rem] p-6 md:p-10"
          >
            <h2 className="font-display text-2xl text-white italic md:text-3xl">Write a note</h2>
            <p className="pb-2 text-sm text-white/45">
              This opens your email app with the message filled in.
            </p>
            <Field id="name" label="Your name" value={form.name} onChange={set("name")} />
            <Field
              id="email"
              label="Your email"
              type="email"
              value={form.email}
              onChange={set("email")}
            />
            <Field
              id="message"
              label="Message"
              multiline
              value={form.message}
              onChange={set("message")}
            />
            <button
              type="submit"
              className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-white font-medium text-ink transition hover:bg-white/90"
            >
              {sending ? "Opening your email app…" : "Open in email app"}
              <Icon
                name="arrow-up-right"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </motion.form>
        </div>
      </section>
    </>
  );
}
