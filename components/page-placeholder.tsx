export function PagePlaceholder({
  subtitle,
  title,
  body,
}: {
  subtitle: string;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className="h-40 bg-brand-navy sm:h-48" aria-hidden />
      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-blue">
          {subtitle}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
          {title}
        </h1>
        <p className="mt-6 leading-relaxed text-slate-600">{body}</p>
      </div>
    </div>
  );
}
