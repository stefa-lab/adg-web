import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Job } from "@/lib/jobs";

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-8 first:mt-0">
      <h2 className="text-[22px] font-bold uppercase leading-tight text-[#2F6FB8]">
        {title}
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="mt-[7px] h-2.5 w-2.5 shrink-0 text-[#2F6FB8]"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
            <span className="font-calibri text-[18px] leading-snug text-brand-navy">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function JobDetail({ job }: { job: Job }) {
  const t = useTranslations("pages.talent.jobs");

  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/talento"
          className="font-calibri inline-flex items-center gap-2 py-2 text-[16px] font-bold text-[#2F6FB8] transition-colors hover:text-brand-navy"
        >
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
            <path d="M15 6l-6 6 6 6" />
          </svg>
          {t("back")}
        </Link>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          {/* Left: the posting itself */}
          <div>
            <h1 className="text-[28px] font-bold uppercase leading-tight text-brand-navy sm:text-[34px]">
              {job.title}
            </h1>
            <p className="font-calibri mt-1 text-[20px] font-bold leading-tight text-[#2F6FB8]">
              {job.unit}
            </p>

            <dl className="font-calibri mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[17px] leading-snug text-brand-navy">
              <div className="flex gap-2">
                <dt className="font-bold">{t("area")}:</dt>
                <dd>{job.area}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-bold">{t("location")}:</dt>
                <dd>{job.location}</dd>
              </div>
              {job.openings ? (
                <dd className="font-bold text-[#2F6FB8]">
                  {t("openingsMany", { count: job.openings })}
                </dd>
              ) : null}
            </dl>

            <div className="mt-10">
              <Section title={t("requirements")} items={job.requirements} />
              {job.duties ? (
                <Section title={t("duties")} items={job.duties} />
              ) : null}
              {job.benefits ? (
                <Section title={t("benefits")} items={job.benefits} />
              ) : null}
              {job.documents ? (
                <Section title={t("documents")} items={job.documents} />
              ) : null}
            </div>
          </div>

          {/* Right: how to apply */}
          <aside
            className="h-fit bg-[#F2F4FA] p-7 lg:sticky lg:top-28"
            style={{ boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)" }}
          >
            <h2 className="font-calibri text-[24px] font-bold leading-tight text-brand-navy">
              {t("applyTitle")}
            </h2>

            <a
              href={`mailto:${job.applyEmail}?subject=${encodeURIComponent(job.emailSubject)}`}
              className="mt-5 flex w-full items-center justify-center bg-[#2F6FB8] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-150 hover:bg-brand-navy active:scale-[0.98]"
            >
              {t("applyButton")}
            </a>

            <p className="font-calibri mt-4 break-words text-[16px] leading-snug text-brand-navy">
              {job.applyEmail}
            </p>
            <p className="font-calibri mt-2 text-[16px] leading-snug text-brand-navy">
              <span className="font-bold">{t("subject")}:</span>{" "}
              {job.emailSubject}
            </p>
            {job.note ? (
              <p className="font-calibri mt-2 text-[16px] leading-snug text-brand-navy">
                *{job.note}
              </p>
            ) : null}

            <h3 className="font-calibri mt-7 text-[18px] font-bold text-brand-navy">
              {t("contact")}
            </h3>
            <ul className="mt-2 space-y-2">
              {job.whatsapp.map((number) => (
                <li key={number}>
                  <a
                    href={`https://wa.me/51${number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-calibri inline-flex items-center gap-2 py-2.5 text-[16px] text-brand-navy transition-colors hover:text-[#2F6FB8] lg:py-1"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden
                      className="h-5 w-5 shrink-0 fill-current text-[#2F6FB8]"
                    >
                      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6c-.25-.13-1.5-.74-1.7-.82-.23-.09-.4-.13-.56.12s-.64.82-.79.99c-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.33.08-.17.04-.31-.02-.44s-.56-1.36-.77-1.86c-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08 4.86 4.86 0 0 0 1.02 2.58 11.15 11.15 0 0 0 4.27 3.78c1.6.69 2.22.75 3.02.63.49-.07 1.5-.61 1.71-1.21.21-.6.21-1.1.15-1.21s-.23-.19-.48-.31z" />
                    </svg>
                    {number}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
