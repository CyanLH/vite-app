import type { NavLink, SiteInfo } from "../data/landing";

type HeaderProps = {
  site: SiteInfo;
  navLinks: NavLink[];
  contactHref: string;
};

const Header = ({ site, navLinks, contactHref }: HeaderProps) => (
  <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-4">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 font-semibold tracking-widest text-white">
        {site.initials}
      </span>
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">{site.role}</p>
        <p className="text-lg font-semibold text-white">{site.name}</p>
      </div>
    </div>
    <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
      {navLinks.map((link) => (
        <a key={link.href} href={link.href} className="transition hover:text-white">
          {link.label}
        </a>
      ))}
    </nav>
    <a
      className="hidden items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white shadow-[0_0_35px_-15px] shadow-emerald-400/50 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-emerald-300/50 md:flex"
      href={contactHref}
    >
      프로젝트 문의
    </a>
  </header>
);

export default Header;
