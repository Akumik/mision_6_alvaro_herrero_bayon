import { NextResponse } from "next/server";
import { crearPersonaje, getPersonaje, getPersonajes, slugify } from "@/lib/personajes";

export async function GET() {
  return NextResponse.json(await getPersonajes());
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "El cuerpo no es JSON válido" }, { status: 400 });
  }

  const nombre = typeof body?.nombre === "string" ? body.nombre.trim() : "";
  const rol = typeof body?.rol === "string" ? body.rol.trim() : "";

  if (!nombre || !rol) {
    return NextResponse.json({ error: "El nombre y el rol son obligatorios" }, { status: 400 });
  }
  if (!slugify(nombre)) {
    return NextResponse.json({ error: "El nombre debe tener letras o números" }, { status: 400 });
  }
  if (await getPersonaje(slugify(nombre))) {
    return NextResponse.json({ error: "Ese pirata ya tiene cartel" }, { status: 409 });
  }

  const nuevo = await crearPersonaje(nombre, rol);
  return NextResponse.json(nuevo, { status: 201 });
}