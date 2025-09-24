type PageFooterProps = {
  year: number;
  contactEmail: string;
  tagline: string;
  siteName: string;
};

const PageFooter = ({ year, contactEmail, tagline, siteName }: PageFooterProps) => (
  <footer className="flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
    <span>
      © {year} {siteName}. {tagline}
    </span>
    <div className="flex items-center gap-4">
      <a href="#hero" className="transition hover:text-white">
        맨 위로 이동
      </a>
      <a href={`mailto:${contactEmail}`} className="transition hover:text-white">
        {contactEmail}
      </a>
    </div>
  </footer>
);

export default PageFooter;
