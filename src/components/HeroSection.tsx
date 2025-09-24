import type { HeroContent, HighlightMetric, SocialLink } from "../data/landing";

type HeroSectionProps = HeroContent & {
  contactEmail: string;
};

const HeroSection = ({
  availabilityLabel,
  title,
  description,
  metrics,
  primaryCta,
  secondaryCtaLabel,
  codeSample,
  socialLinks,
  contactEmail
}: HeroSectionProps) => (
  <section id="hero" className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
    <div className="space-y-10">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-emerald-200">
        {availabilityLabel}
      </span>
      <div className="space-y-6">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="max-w-xl text-base text-slate-300 sm:text-lg">{description}</p>
      </div>
      <MetricGrid metrics={metrics} />
      <div className="flex flex-wrap items-center gap-4">
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-emerald-300"
        >
          {primaryCta}
        </a>
        <a
          href={`mailto:${contactEmail}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
        >
          {contactEmail}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <SocialLinks links={socialLinks} />
    </div>

    <VisualCard codeSample={codeSample} secondaryCtaLabel={secondaryCtaLabel} />
  </section>
);

const MetricGrid = ({ metrics }: { metrics: HighlightMetric[] }) => (
  <div className="flex flex-wrap gap-5">
    {metrics.map((item) => (
      <div
        key={item.label}
        className="flex min-w-[12rem] flex-1 flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur"
      >
        <span className="text-3xl font-semibold text-white sm:text-4xl">{item.value}</span>
        <span className="mt-2 text-sm text-slate-400">{item.label}</span>
      </div>
    ))}
  </div>
);

const SocialLinks = ({ links }: { links: SocialLink[] }) => (
  <div className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
    {links.map((link) => {
      const isExternal = link.href.startsWith("http");
      return (
        <a
          key={link.label}
          href={link.href}
          className="transition hover:text-white"
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer" : undefined}
        >
          {link.label}
        </a>
      );
    })}
  </div>
);

const VisualCard = ({
  codeSample,
  secondaryCtaLabel
}: Pick<HeroContent, "codeSample" | "secondaryCtaLabel">) => (
  <div className="relative">
    <div className="absolute -left-20 top-8 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl" />
    <div className="absolute -right-12 bottom-0 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl" />
    <div className="relative space-y-6 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0px_40px_120px_-60px_rgba(15,118,110,0.6)] backdrop-blur">
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>배포 모니터링</span>
        <span>실시간 상태</span>
      </div>
      <div className="h-1 w-full rounded-full bg-white/10">
        <div className="h-1 w-4/5 rounded-full bg-emerald-400" />
      </div>
      <div className="grid gap-4">
        <article className="rounded-2xl border border-white/5 bg-black/20 p-5">
          <p className="text-sm font-semibold text-white">Blue-Green 무중단 배포</p>
          <p className="mt-2 text-sm text-slate-300">
            Bamboo와 AWS CodeDeploy로 구성한 파이프라인을 통해 라이브 서비스 중단 없이 배포를 반복하고 있습니다.
          </p>
        </article>
        <pre className="overflow-hidden rounded-2xl border border-white/5 bg-black/30 p-5">
          <code className="block whitespace-pre text-[0.75rem] leading-relaxed text-emerald-200">{codeSample}</code>
        </pre>
      </div>
      <span className="inline-flex items-center text-xs uppercase tracking-[0.3em] text-emerald-200">
        {secondaryCtaLabel} 노트
      </span>
    </div>
  </div>
);

export default HeroSection;
