import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-pirata text-6xl">404</p>
      <h1 className="mt-4 text-2xl font-bold">Este pirata no navega por la Grand Line</h1>
      <p className="mt-2 text-tinta/80 dark:text-espuma/80">
        No hay ningún cartel con ese nombre.
      </p>
      <Link href="/personajes" className="mt-6 inline-block rounded-full bg-sombrero px-5 py-3 font-bold text-tinta">
        Ver todos los carteles
      </Link>
    </section>
  );
}