import type { ContactContent } from "../data/landing";

type ContactSectionProps = ContactContent & {
  contactEmail: string;
};

const ContactSection = ({
  eyebrow,
  title,
  description,
  secondaryCtaLabel,
  secondaryCtaHref,
  contactEmail
}: ContactSectionProps) => (
  <section id="contact" className="rounded-[2.5rem] border border-emerald-400/40 bg-emerald-400/10 p-10 text-slate-950 backdrop-blur">
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-4 text-slate-900">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-700">{eyebrow}</p>
        <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
        <p className="max-w-xl text-sm text-slate-700">{description}</p>
      </div>
      <div className="flex flex-col gap-4 text-sm font-semibold">
        <a
          href={`mailto:${contactEmail}`}
          className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-white transition hover:-translate-y-0.5 hover:bg-slate-900"
        >
          메일 보내기
        </a>
        <a
          href={secondaryCtaHref}
          className="inline-flex items-center justify-center rounded-full border border-slate-900/50 bg-white/60 px-6 py-3 text-slate-900 transition hover:-translate-y-0.5 hover:bg-white"
          target="_blank"
          rel="noreferrer"
        >
          {secondaryCtaLabel}
        </a>
      </div>
    </div>
  </section>
);

export default ContactSection;
