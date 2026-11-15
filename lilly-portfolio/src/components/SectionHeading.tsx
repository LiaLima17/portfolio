type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
};

export default function SectionHeading({ index, label, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <p className="hud-label flex items-center gap-3">
        <span className="text-violet-400">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-white/20" />
        {label}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">{title}</h2>
    </div>
  );
}
