import { useTranslations } from "next-intl";
import { PageBanner } from "@/components/page-banner";
import { ContactContent } from "@/components/contact-content";

export default function ContactPage() {
  const t = useTranslations("pages.contact");

  return (
    <>
      <PageBanner
        image="/images/banners/contacto.jpg"
        overline={t("bannerOverline")}
        title={t("bannerTitle")}
        badge={t("bannerBadge")}
      />
      <ContactContent />
    </>
  );
}
