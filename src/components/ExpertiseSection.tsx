import type { ExpertiseItem } from "../data/landing";

type ExpertiseSectionProps = {
  items: ExpertiseItem[];
};

const ExpertiseSection = ({ items }: ExpertiseSectionProps) => (
  <section id="about" className="space-y-12">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-emerald-300">핵심 역량</p>
        <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">실시간 서비스부터 배포 자동화까지 한 번에 책임집니다.</h2>
      </div>
      <p className="max-w-md text-sm text-slate-300">
        현업에서 쌓은 운영 경험을 토대로 성능과 유지보수성, 협업 효율이 균형 잡힌 프론트엔드 제품을 만듭니다.
      </p>
    </div>
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.title}
          className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition hover:border-emerald-400/60 hover:bg-white/[0.05]"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-200">{item.badge}</span>
          <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
          <div className="mt-auto pt-6 text-sm font-semibold text-emerald-300">Partner-ready</div>
        </article>
      ))}
    </div>
  </section>
);

export default ExpertiseSection;
