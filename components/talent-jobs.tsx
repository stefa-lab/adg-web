"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useInView } from "@/hooks/use-in-view";
import { unitColor, type Job } from "@/lib/jobs";

const NEUTRAL_CHIP = { tint: "#F1F4F9", ink: "#5B6B85" };

function Chip({
  icon,
  tint,
  ink,
  children,
}: {
  icon: React.ReactNode;
  tint: string;
  ink: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className="font-calibri inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-bold"
      style={{ backgroundColor: tint, color: ink }}
    >
      {icon}
      {children}
    </span>
  );
}

const CHIP_UNIT = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-3.5 w-3.5">
    <path d="M2 20h20L14.6 5.6a1 1 0 0 0-1.76 0L9.4 12.3l-2-2.6a1 1 0 0 0-1.6.06L2 20z" />
  </svg>
);

const CHIP_LOCATION = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-3.5 w-3.5">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const CHIP_TYPE = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden
    className="h-3.5 w-3.5"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const CHIP_OPENINGS = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-3.5 w-3.5">
    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.3 0-6 1.8-6 4v2h12v-2c0-2.2-2.7-4-6-4zm8-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-.7 0-1.4.1-2 .3 1.2.9 2 2.1 2 3.7v2h5v-2c0-2.2-2.4-4-5-4z" />
  </svg>
);

function Filter({
  label,
  placeholder,
  value,
  onChange,
  options,
  icon,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  icon: React.ReactNode;
}) {
  return (
    <label className="relative block flex-1">
      <span className="sr-only">{label}</span>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#2F6FB8]">
        {icon}
      </span>
      <select
        value={value}
        aria-label={label}
        onChange={(e) => onChange(e.target.value)}
        className="font-calibri w-full appearance-none border border-slate-200/80 bg-white py-3.5 pl-11 pr-10 text-[16px] text-brand-navy outline-none focus:border-[#2F6FB8] focus:ring-2 focus:ring-[#2F6FB8]/25"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2F6FB8]"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </label>
  );
}

const ICON_AREA = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    aria-hidden
    className="h-4 w-4"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

const ICON_LOCATION = (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
    className="h-4 w-4"
  >
    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const ICON_UNIT = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-4 w-4">
    <path d="M2 20h20L14.6 5.6a1 1 0 0 0-1.76 0L9.4 12.3l-2-2.6a1 1 0 0 0-1.6.06L2 20z" />
  </svg>
);

export function TalentJobs({
  jobs,
  areas,
  locations,
  units,
}: {
  jobs: Job[];
  areas: string[];
  locations: string[];
  units: string[];
}) {
  const t = useTranslations("pages.talent.jobs");
  const [area, setArea] = useState("");
  const [location, setLocation] = useState("");
  const [unit, setUnit] = useState("");
  const resultsRef = useRef<HTMLHeadingElement>(null);
  const { ref, inView } = useInView<HTMLDivElement>(0.1);

  const filtered = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (!area || job.area === area) &&
          (!location || job.location === location) &&
          (!unit || job.unit === unit),
      ),
    [jobs, area, location, unit],
  );

  return (
    <section className="bg-[#F2F4FA] px-6 pb-16 pt-14 sm:pb-20">
      <div className="mx-auto max-w-5xl">
        {/* Search header */}
        <h2 className="font-calibri text-[30px] font-bold leading-none text-brand-navy sm:text-[36px]">
          {t("panelTitle")}
        </h2>

        {/* Filters */}
        <div className="mt-5 flex flex-col gap-4 sm:flex-row">
          <Filter
            label={t("areaLabel")}
            placeholder={t("allAreas")}
            value={area}
            onChange={setArea}
            options={areas}
            icon={ICON_AREA}
          />
          <Filter
            label={t("locationLabel")}
            placeholder={t("allLocations")}
            value={location}
            onChange={setLocation}
            options={locations}
            icon={ICON_LOCATION}
          />
          <Filter
            label={t("unitLabel")}
            placeholder={t("allUnits")}
            value={unit}
            onChange={setUnit}
            options={units}
            icon={ICON_UNIT}
          />
          {/* Results update the moment a filter changes; on a phone the list
              sits below the fold, so this takes the user straight to it. */}
          <button
            type="button"
            onClick={() =>
              resultsRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
            className="shrink-0 bg-[#2F6FB8] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all duration-150 hover:bg-brand-navy active:scale-[0.98]"
          >
            {t("searchButton")}
          </button>
        </div>

        {/* Results */}
        <h2
          ref={resultsRef}
          className="font-calibri mt-14 scroll-mt-28 text-[30px] font-bold leading-none text-brand-navy sm:text-[36px]"
        >
          {t("listTitle")}
        </h2>

        {filtered.length === 0 ? (
          <p className="font-calibri mt-6 text-[18px] text-brand-navy">
            {t("noResults")}
          </p>
        ) : (
          <div ref={ref} className="mt-8 grid items-stretch gap-8 md:grid-cols-2">
            {filtered.map((job, i) => {
              const color = unitColor(job.unit);
              return (
              <article
                key={job.slug}
                className={`flex flex-col border border-slate-200/80 bg-white px-7 pb-7 pt-7 transition-all duration-300 hover:-translate-y-1 ${
                  inView ? "animate-panel-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.08 + i * 0.09}s` }}
              >
                {/* Sentence case regardless of how the title is written in the
                    data: everything lowercase, first letter back to caps. */}
                <h3 className="font-calibri text-[21px] font-bold lowercase leading-tight text-brand-navy first-letter:uppercase">
                  {job.title}
                </h3>

                {/* Only the unit chip carries the mine's colour; the rest stay
                    neutral so the card reads light instead of shouting. */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Chip icon={CHIP_UNIT} tint={color.tint} ink={color.ink}>
                    Adgeminco - {job.unit}
                  </Chip>
                  <Chip
                    icon={CHIP_LOCATION}
                    tint={NEUTRAL_CHIP.tint}
                    ink={NEUTRAL_CHIP.ink}
                  >
                    {job.location}
                  </Chip>
                  <Chip
                    icon={CHIP_TYPE}
                    tint={NEUTRAL_CHIP.tint}
                    ink={NEUTRAL_CHIP.ink}
                  >
                    {job.contractType}
                  </Chip>
                </div>

                {/* Own row so the vacancy count always sits on a second line,
                    whatever the length of the chips above. */}
                <div className="mt-2 flex flex-wrap gap-2">
                  {/* Always shown: a posting without a stated count is one vacancy. */}
                  <Chip
                    icon={CHIP_OPENINGS}
                    tint={NEUTRAL_CHIP.tint}
                    ink={NEUTRAL_CHIP.ink}
                  >
                    {(job.openings ?? 1) === 1
                      ? t("openingsOne")
                      : t("openingsMany", { count: job.openings! })}
                  </Chip>
                </div>

                <p className="font-calibri mt-4 text-[16px] leading-relaxed text-brand-navy/75">
                  {job.summary}
                </p>

                {/* mt-auto pins this row to the bottom, so the buttons line up
                    across cards whatever the summary length. */}
                <div className="mt-auto pt-6">
                  <Link
                    href={`/talento/${job.slug}`}
                    className="flex w-full items-center justify-center gap-2 bg-[#2F6FB8] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-150 hover:bg-brand-navy active:scale-[0.98]"
                  >
                    {t("view")}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className="h-4 w-4"
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
