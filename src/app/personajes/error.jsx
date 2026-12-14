"use client";

export default function Error({ reset }) {
    return (
        <div role="alert" className="mx-auto max-w-md rounded-2xl border-2 p-6 text-center shadow-sello">
        <p className="font-pirata text-4xl">¡Naufragio!</p>
        <p className="mt-2">Algo ha fallado al cargar los carteles.</p>
        <button
            onClick={reset}
            className="mt-4 cursor-pointer rounded-full bg-sombrero px-5 py-2 font-bold text-tinta"
        >
            Reintentar
        </button>
        </div>
  );
}