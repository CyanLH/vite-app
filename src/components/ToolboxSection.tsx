type ToolboxSectionProps = {
  items: string[];
};

const ToolboxSection = ({ items }: ToolboxSectionProps) => (
  <section className="space-y-10">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-emerald-300">기술 스택</p>
        <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
          안정적인 운영과 확장을 위한 즐겨 쓰는 도구들입니다.
        </h2>
      </div>
      <p className="max-w-md text-sm text-slate-300">
        실서비스에서 검증한 스택과 협업 방식을 꾸준히 다듬어 빠른 반복과 높은 품질을 동시에 추구합니다.
      </p>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      {items.map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition hover:border-emerald-400/50 hover:text-white"
        >
          {item}
        </div>
      ))}
    </div>
  </section>
);

export default ToolboxSection;
