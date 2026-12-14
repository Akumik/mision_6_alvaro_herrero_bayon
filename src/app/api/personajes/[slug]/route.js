import { NextResponse } from "next/server";
import { getPersonaje } from "@/lib/personajes";

export async function GET(request, { params }) {
  const { slug } = params;
  const personaje = await getPersonaje(slug);

  if (!personaje) {
    return NextResponse.json({ error: "Pirata no encontrado" }, { status: 404 });
  }
  return NextResponse.json(personaje);
}