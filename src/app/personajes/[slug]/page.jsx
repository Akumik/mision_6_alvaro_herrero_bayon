import Link from "next/link";
import { notFound } from "next/navigation";
import Cartel from "@/components/Cartel";
import { getPersonaje } from "@/lib/personajes";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const personaje = await getPersonaje(slug);
  return { title: personaje ? `${personaje.nombre} | One Piece Wiki` : "Pirata no encontrado" };
}

export default async function PersonajePage({ params }) {
  const { slug } = await params; 
  const personaje = await getPersonaje(slug);

  if (!personaje) notFound(); 

  return (
    <div className="mx-auto max-w-sm">
      <Cartel personaje={personaje} />
      <Link href="/personajes" className="mt-6 inline-block font-bold hover:underline">
        ← Volver a los carteles
      </Link>
    </div>
  );
}