import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Antes esto vivía en middleware.ts. Next 16 renombró el archivo a proxy.ts y
// avisaba en cada compilación de que el nombre viejo está deprecado. El
// contenido es el mismo: redirige "/" al idioma que corresponda y mantiene el
// prefijo /es o /en en todas las rutas.
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
