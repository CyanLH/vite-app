const GradientBackdrop = () => (
  <div className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-500/30 blur-[140px]" />
    <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] translate-x-1/3 rounded-full bg-sky-500/20 blur-[150px]" />
    <div className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
  </div>
);

export default GradientBackdrop;
