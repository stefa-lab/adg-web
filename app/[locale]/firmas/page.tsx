import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { SignatureApp } from "@/components/signature-app";

/**
 * Herramienta interna: genera la firma de correo de cada colaborador.
 *
 * No aparece en el menú, ni en el mapa del sitio, ni se deja indexar: se llega
 * pulsando el logo del pie de página. El filtro de acceso está dentro del
 * componente.
 */
const SITIO = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adgeminco.pe";

export const metadata = {
  title: "Generador de firmas | Adgeminco",
  robots: { index: false, follow: false },
};

export default function SignaturesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(use(params).locale);

  return (
    <>
      {/* Aquí la cabecera es la blanca, la misma que aparece al hacer scroll en
          el resto del sitio. Va fija y se monta encima del contenido, así que
          esta franja reserva su alto para que no tape el título. */}
      <div className="h-[60px]" />

      <section className="bg-white px-6 pb-14 pt-10 sm:pb-20 sm:pt-14">
        <SignatureApp sitio={SITIO} />
      </section>
    </>
  );
}
