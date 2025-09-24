import type { ProjectItem } from "../data/landing";

type ProjectsSectionProps = {
  items: ProjectItem[];
};

const ProjectsSection = ({ items }: ProjectsSectionProps) => (
  <section id="projects" className="space-y-12">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-emerald-300">주요 프로젝트</p>
        <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
          실서비스 운영으로 검증된 경험을 소개합니다.
        </h2>
      </div>
      <a href="#contact" className="text-sm font-semibold text-emerald-300 transition hover:text-emerald-200">
        자세한 사례 요청하기 ↗
      </a>
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      {items.map((project) => (
        <article
          key={project.title}
          className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-white/[0.06]"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
            <span>Case Study</span>
            <span className="text-emerald-300">{project.stats}</span>
          </div>
          <h3 className="mt-5 text-2xl font-semibold text-white group-hover:text-emerald-200">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-slate-200">
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default ProjectsSection;
