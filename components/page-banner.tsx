import Image, { getImageProps } from "next/image";

/** Versión de la foto pensada para el celular, con sus medidas reales. */
export type FotoMovil = { src: string; width: number; height: number };

/**
 * La franja del banner cambia mucho de forma: en escritorio es panorámica
 * (relación 2.85) y en el celular casi cuadrada (0.86 a 1.02). Una sola foto
 * estirada a las dos formas se ve muy recortada en el teléfono, así que las
 * páginas pueden pasar además una versión móvil.
 *
 * El `<picture>` con los srcSet de `getImageProps` es la única forma de que el
 * teléfono descargue solo su versión: con dos `<Image>` y clases de mostrar y
 * ocultar, el navegador se baja las dos.
 */
function FotoDelBanner({
  escritorio,
  movil,
}: {
  escritorio: string;
  movil: FotoMovil;
}) {
  const comun = {
    alt: "",
    loading: "eager" as const,
    fetchPriority: "high" as const,
  };

  const {
    props: { srcSet: srcEscritorio },
  } = getImageProps({
    ...comun,
    // Solo se usa el srcSet: la foto se coloca con CSS, así que estas medidas
    // no afectan al tamaño en pantalla, únicamente a las variantes generadas.
    width: 2400,
    height: 1024,
    quality: 80,
    sizes: "100vw",
    src: escritorio,
  });

  const { props: propsMovil } = getImageProps({
    ...comun,
    width: movil.width,
    height: movil.height,
    // Más alta que en el resto del sitio: es la foto que domina la pantalla
    // del teléfono y se pidió no perder calidad ahí.
    quality: 90,
    // Por debajo de 640 la franja tiene alto fijo (420px) y `object-cover` la
    // dibuja desbordada por los lados para llenarlo, siempre con el mismo
    // ancho: 420 × 1.15 = 484px, sin importar la pantalla. Pedir ese número
    // exacto es más preciso que estimarlo con vw: ni se amplía (lo que se veía
    // pixelado en el banner del inicio) ni se descarga de más.
    sizes: `(min-width: 640px) 100vw, ${Math.ceil((420 * movil.width) / movil.height)}px`,
    src: movil.src,
  });

  return (
    <>
      {/* Esta foto es lo más grande de la pantalla y lo último en aparecer, así
          que marca cuándo la página "se ve cargada". Sin este aviso el navegador
          no se entera de que existe hasta que termina de leer el HTML. React
          sube estas etiquetas al <head> solo. Va una por tamaño de pantalla,
          para que cada dispositivo adelante únicamente su versión. */}
      <link
        rel="preload"
        as="image"
        media="(max-width: 639px)"
        imageSrcSet={propsMovil.srcSet}
        imageSizes={propsMovil.sizes}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(min-width: 640px)"
        imageSrcSet={srcEscritorio}
        imageSizes="100vw"
        fetchPriority="high"
      />
      <picture>
        <source
          media="(min-width: 640px)"
          srcSet={srcEscritorio}
          sizes="100vw"
        />
        <img
          {...propsMovil}
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>
    </>
  );
}

export function PageBanner({
  image,
  mobileImage,
  overline,
  title,
  badge,
}: {
  image: string;
  mobileImage?: FotoMovil;
  overline: string;
  title: string;
  badge: string;
}) {
  return (
    <section className="relative z-10 bg-brand-navy">
      {/* Es lo primero que se ve, así que carga de inmediato y con prioridad. */}
      {mobileImage ? (
        <FotoDelBanner escritorio={image} movil={mobileImage} />
      ) : (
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
      )}

      <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col items-center justify-center px-6 pb-16 pt-24 text-center sm:min-h-[480px]">
        {/* En celular estos dos quedaban chicos frente a la foto: 16 y 24px en
            vez de 14 y 20. De sm en adelante no cambia nada. */}
        <span className="mt-3 text-[16px] font-medium uppercase leading-tight text-white/70 sm:text-[18px] lg:text-[22px]">
          {overline}
        </span>
        <h1 className="mt-1 max-w-3xl text-[24px] font-bold uppercase leading-tight text-white sm:text-[26px] lg:text-[34px]">
          {title}
        </h1>
        <span className="mt-4 rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-brand-navy shadow-md">
          {badge}
        </span>
      </div>
    </section>
  );
}
