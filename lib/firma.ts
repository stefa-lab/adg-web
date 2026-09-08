/**
 * Firma de correo de Adgeminco.
 *
 * El HTML que sale de aquí se pega en Outlook, así que va con tablas y estilos
 * escritos en cada etiqueta. Outlook de escritorio dibuja el correo con el
 * motor de Word: no entiende hojas de estilo, ni clases, ni flexbox. Cualquier
 * intento de hacerlo "moderno" se ve roto en la mitad de los buzones.
 */

/** Lo que no cambia entre una persona y otra. */
export const EMPRESA = {
  logo: "/images/firma/adgeminco.png",
  logoAncho: 150,
  logoAlto: 23,
  direccion: "Calle Fermín Tanguis 145 Of.1101, La Victoria",
  telefono: "Teléfono: 511 2305200",
  web: "www.adgeminco.pe",
  webUrl: "https://www.adgeminco.pe",
};

const AZUL = "#001E60";
const LINEA = AZUL;
const TIPOGRAFIA = "Calibri, Arial, Helvetica, sans-serif";

/** Solo entra quien tenga correo de la empresa. */
export const DOMINIO_INTERNO = "@adgeminco.pe";

export function esCorreoDeLaEmpresa(valor: string): boolean {
  const limpio = valor.trim().toLowerCase();
  // Tiene que haber algo antes de la arroba: "@adgeminco.pe" a secas no vale.
  return limpio.length > DOMINIO_INTERNO.length && limpio.endsWith(DOMINIO_INTERNO);
}

/** Lo que la persona escribe acaba dentro de un HTML, así que se escapa. */
function escapar(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export type DatosFirma = {
  nombre: string;
  cargo: string;
  correo: string;
};

/**
 * `sitio` es el dominio desde donde se sirve el logo. Tiene que ser una
 * dirección completa y pública: un correo se abre fuera de la web, así que una
 * ruta relativa no cargaría la imagen.
 */
export function construirFirma(datos: DatosFirma, sitio: string): string {
  const nombre = escapar(datos.nombre.trim());
  const cargo = escapar(datos.cargo.trim());
  const correo = escapar(datos.correo.trim());
  const logo = `${sitio.replace(/\/$/, "")}${EMPRESA.logo}`;

  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:${TIPOGRAFIA};color:${AZUL};">
  <tr>
    <td align="left" style="padding:8px 0;vertical-align:top;text-align:left;">
      ${/* El envoltorio con font-size 0 quita el hueco que deja debajo una
           imagen en línea. Y `display:inline` va escrito a mano porque el
           reset del sitio pone las imágenes en bloque, y entonces la vista
           previa no coincidiría con lo que se ve en el correo. */ ""}
      <div style="font-size:0;line-height:0;">
        <img src="${logo}" width="${EMPRESA.logoAncho}" height="${EMPRESA.logoAlto}" alt="ADGEMINCO" style="display:inline;border:0;outline:none;text-decoration:none;" />
      </div>
      <div style="margin-top:6px;font-family:${TIPOGRAFIA};font-size:12px;line-height:15px;color:${AZUL};white-space:nowrap;">
        ${escapar(EMPRESA.direccion)}<br />
        ${escapar(EMPRESA.telefono)}<br />
        <a href="${EMPRESA.webUrl}" style="color:${AZUL};text-decoration:none;">${EMPRESA.web}</a>
      </div>
    </td>
    <td style="padding:8px 34px;vertical-align:middle;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <td width="1" height="46" bgcolor="${LINEA}" style="width:1px;height:46px;background-color:${LINEA};font-size:0;line-height:0;">&nbsp;</td>
        </tr>
      </table>
    </td>
    <td style="padding:8px 0;vertical-align:top;">
      <div style="margin-top:6px;font-family:${TIPOGRAFIA};font-size:18px;line-height:21px;font-weight:bold;color:${AZUL};">${nombre}</div>
      <div style="font-family:${TIPOGRAFIA};font-size:16px;line-height:19px;color:${AZUL};">${cargo}</div>
      <div style="margin-top:11px;font-family:${TIPOGRAFIA};font-size:13px;line-height:18px;color:${AZUL};">
        <a href="mailto:${correo}" style="color:${AZUL};text-decoration:none;">${correo}</a>
      </div>
    </td>
  </tr>
</table>`;
}

/** Versión en texto plano, para los buzones que no aceptan formato. */
export function firmaEnTextoPlano(datos: DatosFirma): string {
  return [
    datos.nombre.trim(),
    datos.cargo.trim(),
    datos.correo.trim(),
    "",
    "ADGEMINCO",
    EMPRESA.direccion,
    EMPRESA.telefono,
    EMPRESA.web,
  ].join("\n");
}
