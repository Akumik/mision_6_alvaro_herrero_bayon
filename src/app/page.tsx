import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
      <div>
        <h1 className="font-pirata text-5xl lg:text-7xl">One Piece Wiki</h1>
        <p className="mt-4 text-lg text-tinta/80 dark:text-espuma/80">
          Los carteles de SE BUSCA de la Grand Line en una sola wiki.
        </p>
        <Link
          href="/personajes"
          className="mt-6 inline-block rounded-full bg-sombrero px-5 py-3 font-bold text-tinta"
        >
          Ver los carteles
        </Link>
      </div>

      <div className="mx-auto w-full max-w-sm rounded-2xl border-2 p-6 text-center shadow-sello">
        <p className="font-pirata text-5xl">SE BUSCA</p>
        <img
          src="/img/banderamugiwara.jpg"
          alt="Bandera pirata de los Mugiwara"
          className="my-4 aspect-square w-full rounded-xl border-2 object-cover"
        />
        <p className="text-xl font-bold">Tu próxima búsqueda</p>
        <p className="mt-2 text-2xl font-bold text-coral dark:text-sombrero">฿ 3.000.000.000</p>
      </div>
    </section>
  );
}