"use client"; 

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormularioCartel() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = Object.fromEntries(new FormData(form)); 
    
    setEnviando(true);
    setError("");
    setExito("");

    try {
        const res = await fetch("/api/personajes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error); 
        return;
      }

      form.reset();
      setExito(`¡Cartel de ${json.nombre} publicado!`);
      router.refresh(); 
    } catch {
      setError("No se pudo conectar con el servidor");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="mx-auto mt-16 flex max-w-md flex-col gap-3 rounded-2xl border-2 p-6 shadow-sello"
    >
      <h3 className="font-pirata text-3xl">Publicar un cartel</h3>

      <label htmlFor="nombre" className="font-bold">Nombre</label>
      <input id="nombre" name="nombre" autoComplete="off" className="rounded-lg border-2 bg-transparent px-3 py-2" />

      <label htmlFor="rol" className="font-bold">Rol</label>
      <input id="rol" name="rol" autoComplete="off" className="rounded-lg border-2 bg-transparent px-3 py-2" />

      <button
        disabled={enviando}
        className="mt-2 cursor-pointer rounded-full bg-sombrero px-5 py-3 font-bold text-tinta disabled:opacity-50"
      >
        {enviando ? "Publicando…" : "Publicar cartel"}
      </button>

      {error && <p role="alert" className="font-bold text-coral">{error}</p>}
      {exito && <p role="status" className="font-bold">{exito}</p>}
    </form>
  );
}