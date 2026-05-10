type SectionHeadingProps = {
    title: string;
    subtitle?: string;
  };
  
  export default function SectionHeading({
    title,
    subtitle,
  }: SectionHeadingProps) {
    return (
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm text-slate-400 md:text-base">{subtitle}</p>
        )}
      </div>
    );
  }