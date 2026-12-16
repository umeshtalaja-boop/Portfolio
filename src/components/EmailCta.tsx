import CopyEmail from "./CopyEmail";
import Icon from "./Icon";
import Magnet from "./fx/Magnet";
import SplitText from "./fx/SplitText";
import { me } from "../data";

/** Closing call-out on the home page: heading plus email and copy-email actions. */
export default function EmailCta() {
  return (
    <section className="px-6 pt-24 md:px-10 md:pt-48">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
        <h2 className="font-display text-[2.5rem] leading-[0.95] text-white sm:text-5xl md:text-7xl">
          <SplitText text="Working on something" by="words" />{" "}
          <SplitText text="interesting?" by="words" delay={0.2} className="text-white/45 italic" />
        </h2>
        <div className="flex flex-col gap-5 md:items-end">
          <p className="max-w-sm text-white/60 md:text-right">
            I'm open to internships, collaborations and problems worth solving.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnet>
              <a
                href={`mailto:${me.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-medium text-ink transition hover:bg-white/85"
              >
                Email me <Icon name="arrow-up-right" className="size-4" />
              </a>
            </Magnet>
            <CopyEmail />
          </div>
        </div>
      </div>
    </section>
  );
}
