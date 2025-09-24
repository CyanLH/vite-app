import type { TimelineItem } from "../data/landing";

type ProcessSectionProps = {
  items: TimelineItem[];
};

const ProcessSection = ({ items }: ProcessSectionProps) => (
  <section id="process" className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
    <div className="space-y-4">
      <p className="text-sm uppercase tracking-[0.4em] text-emerald-300">커리어 여정</p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">현장에서 쌓은 도메인 지식과 운영 경험입니다.</h2>
      <p className="text-sm text-slate-300">
        다양한 업계의 요구를 제품으로 연결하며 팀과 함께 학습한 결과물입니다.
      </p>
    </div>
    <div className="space-y-8">
      {items.map((item, index) => (
        <div
          key={item.company}
          className="grid gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
            <span>{item.period}</span>
            <span>Phase {index + 1}</span>
          </div>
          <p className="text-lg font-semibold text-white">{item.company}</p>
          <p className="text-sm leading-relaxed text-slate-300">{item.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default ProcessSection;
