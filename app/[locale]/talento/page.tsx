import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";

export default function TalentPage() {
  const t = useTranslations("pages.talent");

  return (
    <>
      <PageBanner
        image="/images/banners/talento.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <p className="font-calibri text-[18px] leading-relaxed text-brand-navy">
          {t("body")}
        </p>
      </div>
    </>
  );
}
