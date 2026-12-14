const iniciales = [
  { slug: "luffy", nombre: "Monkey D. Luffy", rol: "Capitán", recompensa: 3_000_000_000, img: "/img/luffy.jpg" },
  { slug: "zoro", nombre: "Roronoa Zoro", rol: "Espadachín", recompensa: 1_111_000_000, img: "/img/zoro.jpg" },
  { slug: "nami", nombre: "Nami", rol: "Navegante", recompensa: 366_000_000, img: "/img/nami.jpg" },
  { slug: "sanji", nombre: "Sanji", rol: "Cocinero", recompensa: 1_032_000_000, img: "/img/sanji.jpg" },
];

globalThis.__personajes ??= [...iniciales];
const personajes = globalThis.__personajes;


export function slugify(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function getPersonajes() {
  return personajes;
}

export async function getPersonaje(slug) {
  return personajes.find((p) => p.slug === slug) ?? null;
}

export async function crearPersonaje(nombre, rol) {
  const nuevo = {
    slug: slugify(nombre),
    nombre,
    rol,
    recompensa: null,
    img: "/img/banderamugiwara.jpg",
  };
  personajes.push(nuevo);
  return nuevo;
}