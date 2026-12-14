export default function Cartel({ personaje }) {
  return (
    <article className="rounded-2xl border-2 p-6 text-center shadow-sello">
      <p className="font-pirata text-2xl">SE BUSCA</p>
      <img
        src={personaje.img}
        alt={`Cartel de ${personaje.nombre}`}
        className="my-3 aspect-square w-full rounded-xl border-2 object-cover"
      />
      <h3 className="text-xl font-bold">{personaje.nombre}</h3>
      <p className="text-tinta/80 dark:text-espuma/80">{personaje.rol}</p>
      <p className="mt-2 font-bold text-coral dark:text-sombrero">
        {personaje.recompensa === null
          ? "Recompensa desconocida"
          : `฿ ${personaje.recompensa.toLocaleString("es-ES")}`}
      </p>
    </article>
  );
}