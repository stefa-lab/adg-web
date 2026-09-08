"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  DOMINIO_INTERNO,
  construirFirma,
  esCorreoDeLaEmpresa,
  firmaEnTextoPlano,
} from "@/lib/firma";

const CLASE_CAMPO =
  "font-calibri mt-1 w-full border border-[#C9CEDD] bg-white px-3 py-2.5 text-[16px] text-brand-navy outline-none transition-colors focus:border-[#2F6FB8]";

const CLASE_BOTON =
  "cursor-pointer bg-[#2F6FB8] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-150 hover:bg-brand-navy active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40";

function Campo({
  etiqueta,
  valor,
  onChange,
  tipo = "text",
  ejemplo,
  ayuda,
}: {
  etiqueta: string;
  valor: string;
  onChange: (v: string) => void;
  tipo?: string;
  ejemplo?: string;
  ayuda?: string;
}) {
  return (
    <label className="block">
      <span className="font-calibri text-[15px] font-bold text-brand-navy">
        {etiqueta}
      </span>
      <input
        type={tipo}
        value={valor}
        placeholder={ejemplo}
        onChange={(e) => onChange(e.target.value)}
        className={CLASE_CAMPO}
      />
      {ayuda ? (
        <span className="font-calibri mt-1 block text-[14px] leading-snug text-brand-navy/60">
          {ayuda}
        </span>
      ) : null}
    </label>
  );
}

export function SignatureApp({ sitio }: { sitio: string }) {
  const t = useTranslations("signature");

  // ── Filtro de acceso ──────────────────────────────────────────────────
  // No es una contraseña de verdad: la comprobación ocurre en el navegador y
  // el correo de la empresa se puede adivinar. Es una cortina para que la
  // herramienta no quede a la vista de cualquiera, no una cerradura.
  const [clave, setClave] = useState("");
  const [dentro, setDentro] = useState(false);
  const [errorClave, setErrorClave] = useState(false);

  // ── Datos de la persona ───────────────────────────────────────────────
  const [nombre, setNombre] = useState("");
  const [cargo, setCargo] = useState("");
  const [correo, setCorreo] = useState("");
  const [aviso, setAviso] = useState<"copiado" | "error" | null>(null);

  function comprobarClave(e: React.FormEvent) {
    e.preventDefault();
    if (esCorreoDeLaEmpresa(clave)) {
      setDentro(true);
      setErrorClave(false);
      // El correo con el que entró es el suyo: se aprovecha en el formulario.
      setCorreo(clave.trim().toLowerCase());
    } else {
      setErrorClave(true);
    }
  }

  const completo =
    nombre.trim() !== "" && cargo.trim() !== "" && esCorreoDeLaEmpresa(correo);

  // El HTML que se copia lleva la dirección completa del logo: un correo se
  // abre fuera de la web y una ruta relativa no cargaría la imagen.
  const html = useMemo(
    () => construirFirma({ nombre, cargo, correo }, sitio),
    [nombre, cargo, correo, sitio],
  );

  // La vista previa usa la ruta local del mismo archivo. Así se ve el logo
  // aunque el sitio todavía no esté publicado; lo demás es idéntico.
  const htmlVistaPrevia = useMemo(
    () => construirFirma({ nombre, cargo, correo }, ""),
    [nombre, cargo, correo],
  );

  async function copiarFirma() {
    const texto = firmaEnTextoPlano({ nombre, cargo, correo });
    try {
      // Se copia con formato para poder pegarla tal cual en Outlook; el texto
      // plano viaja de reserva para los buzones que no aceptan formato.
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([texto], { type: "text/plain" }),
        }),
      ]);
      setAviso("copiado");
    } catch {
      setAviso("error");
    }
    setTimeout(() => setAviso(null), 3000);
  }

  // ── Pantalla del filtro ───────────────────────────────────────────────
  if (!dentro) {
    return (
      <div className="mx-auto max-w-md">
        <h1 className="font-calibri text-[25px] font-bold text-brand-navy">
          {t("gateTitle")}
        </h1>
        <p className="font-calibri mt-3 text-[16px] leading-snug text-brand-navy/70">
          {t("gateHint")}
        </p>

        <form onSubmit={comprobarClave} className="mt-7">
          <label className="block">
            <span className="font-calibri text-[15px] font-bold text-brand-navy">
              {t("gateLabel")}
            </span>
            <input
              type="password"
              value={clave}
              autoFocus
              onChange={(e) => {
                setClave(e.target.value);
                setErrorClave(false);
              }}
              className={CLASE_CAMPO}
            />
          </label>

          {errorClave ? (
            <p className="font-calibri mt-2 text-[15px] text-[#C0392B]">
              {t("gateError")}
            </p>
          ) : null}

          <button type="submit" className={CLASE_BOTON + " mt-5 w-full"}>
            {t("gateButton")}
          </button>
        </form>
      </div>
    );
  }

  // ── La herramienta ────────────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-calibri text-[25px] font-bold text-brand-navy">
        {t("title")}
      </h1>
      <p className="font-calibri mt-3 max-w-2xl text-[17px] leading-snug text-brand-navy">
        {t("intro")}
      </p>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[340px_1fr] lg:gap-14">
        {/* Datos */}
        <div className="space-y-5">
          <Campo
            etiqueta={t("fieldName")}
            valor={nombre}
            onChange={setNombre}
            ejemplo={t("namePlaceholder")}
            ayuda={t("nameHint")}
          />
          <Campo
            etiqueta={t("fieldRole")}
            valor={cargo}
            onChange={setCargo}
            ejemplo={t("rolePlaceholder")}
          />
          <Campo
            etiqueta={t("fieldEmail")}
            valor={correo}
            onChange={setCorreo}
            tipo="email"
            ejemplo={"nombre" + DOMINIO_INTERNO}
          />
        </div>

        {/* Vista previa y copiado */}
        <div>
          <h2 className="font-calibri text-[18px] font-bold text-brand-navy">
            {t("previewTitle")}
          </h2>

          <div
            // w-fit: la caja se ajusta a la firma. Si ocupara toda la
            // columna se vería un rectángulo largo y medio vacío.
            className="mt-4 w-fit max-w-full overflow-x-auto bg-white p-6"
            style={{ boxShadow: "10.7px 10.7px 7.6px rgba(55, 108, 180, 0.2)" }}
          >
            {/* Es el mismo HTML que se copia salvo por la ruta del logo, así
                que lo que se ve aquí es lo que llegará al correo. */}
            <div dangerouslySetInnerHTML={{ __html: htmlVistaPrevia }} />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copiarFirma}
              disabled={!completo}
              className={CLASE_BOTON}
            >
              {t("copy")}
            </button>
            {aviso ? (
              <span
                className={
                  "font-calibri text-[15px] " +
                  (aviso === "copiado" ? "text-[#2F6FB8]" : "text-[#C0392B]")
                }
              >
                {aviso === "copiado" ? t("copied") : t("copyError")}
              </span>
            ) : null}
          </div>

        </div>
      </div>

      {/* Instrucciones */}
      <div className="mt-14 border-t border-[#C9CEDD] pt-8">
        <h2 className="font-calibri text-[22px] font-bold text-brand-navy">
          {t("howTitle")}
        </h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {(["howWeb", "howDesktop"] as const).map((clave) => {
            const pasos = t.raw(clave) as string[];
            const [titulo, ...resto] = pasos;
            return (
              <div key={clave}>
                <h3 className="font-calibri text-[16px] font-bold text-[#2F6FB8]">
                  {titulo}
                </h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5">
                  {resto.map((paso) => (
                    <li
                      key={paso}
                      className="font-calibri text-[16px] leading-snug text-brand-navy"
                    >
                      {paso}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
        <p className="font-calibri mt-6 text-[15px] leading-snug text-brand-navy/70">
          {t("howTip")}
        </p>
      </div>
    </div>
  );
}
