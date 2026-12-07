export const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <article className="service-card group/feature">
      <div className="relative z-10 flex h-full flex-col">
        <div className="service-icon mb-4 [&>svg]:h-5 [&>svg]:w-5">
          {icon}
        </div>
        <div className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-emerald-100/45">
          0{index + 1}
        </div>
        <h3 className="text-sm font-semibold leading-snug text-slate-100 sm:text-base">
          {title}
        </h3>
        <p className="mt-2 text-xs leading-6 text-slate-400 sm:text-sm">
          {description}
        </p>
      </div>
    </article>
  );
};
