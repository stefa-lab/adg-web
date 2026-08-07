import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getJob, getJobs } from "@/lib/jobs";
import { JobDetail } from "@/components/job-detail";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getJobs().map((job) => ({ locale, slug: job.slug })),
  );
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  // Junto con el mismo aviso en el layout, permite que cada convocatoria se
  // genere una sola vez al compilar en vez de renderizarse en cada visita.
  setRequestLocale(locale);

  const job = getJob(slug);

  if (!job) {
    notFound();
  }

  return (
    <>
      {/* Structured data so the opening can surface in Google for Jobs. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: job.title,
            description: [
              ...job.requirements,
              ...(job.duties ?? []),
              ...(job.benefits ?? []),
            ]
              .map((line) => `<li>${line}</li>`)
              .join(""),
            datePosted: job.publishedAt,
            employmentType: "FULL_TIME",
            hiringOrganization: {
              "@type": "Organization",
              name: "Adgeminco",
              sameAs: "https://www.linkedin.com/company/adgeminco-sac/",
            },
            jobLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                addressLocality: job.location,
                addressCountry: "PE",
              },
            },
            ...(job.openings ? { totalJobOpenings: job.openings } : {}),
          }),
        }}
      />
      <JobDetail job={job} />
    </>
  );
}
