import Image from "next/image";

export function PageBanner({
  image,
  overline,
  title,
  badge,
}: {
  image: string;
  overline: string;
  title: string;
  badge: string;
}) {
  return (
    <section className="relative z-10 bg-brand-navy">
      {/* Es lo primero que se ve, así que carga de inmediato y con prioridad. */}
      <Image
        src={image}
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        quality={80}
        loading="eager"
        fetchPriority="high"
        className="object-cover object-center"
      />

      <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-center px-6 pb-16 pt-24 text-center sm:min-h-[480px]">
        <span className="mt-3 text-[14px] font-medium uppercase leading-tight text-white/70 sm:text-[18px] lg:text-[22px]">
          {overline}
        </span>
        <h1 className="mt-1 max-w-3xl text-[20px] font-bold uppercase leading-tight text-white sm:text-[26px] lg:text-[34px]">
          {title}
        </h1>
        <span className="mt-4 rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-brand-navy shadow-md">
          {badge}
        </span>
      </div>
    </section>
  );
}
