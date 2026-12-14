export default function PersonajesLayout({ children }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-pirata text-4xl md:text-5xl">Carteles de SE BUSCA</h2>
      <div className="mt-8">
        {children}
      </div>
    </section>
  );
}