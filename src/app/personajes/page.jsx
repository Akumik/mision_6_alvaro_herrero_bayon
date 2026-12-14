import Link from "next/link";
import Cartel from "@/components/Cartel";
import { getPersonajes } from "@/lib/personajes";
import FormularioCartel from "@/components/FormularioCartel";

export const dynamic = "force-dynamic";

export default async function PersonajesPage() {
  const personajes = await getPersonajes(); 

  return (
    <>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {personajes.map((p) => (
            <Link key={p.slug} href={`/personajes/${p.slug}`} className="block transition hover:-translate-y-1">
            <Cartel personaje={p} />
            </Link>
        ))}
        </div>
        <FormularioCartel />
    </>
  );
}