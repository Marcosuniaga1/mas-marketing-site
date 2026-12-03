// Dirección corta y pública de la landing de Hipócrates: masmarketingagency.com/hipocrates
// Entrega el mismo HTML de public/propuestas/partner-hipocrates.html. Se genera como archivo
// estático al compilar (force-static), así funciona igual en Netlify y en Vercel; los códigos
// de origen (?c=VE-IG) los lee la propia página desde la barra del navegador.
import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const html = await readFile(path.join(process.cwd(), "public/propuestas/partner-hipocrates.html"), "utf8");
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
