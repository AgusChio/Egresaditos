const fotos = import.meta.glob("./assets/egresaditos/*.jpg", { eager: true, import: "default" });
const foto = (slug) => fotos[`./assets/egresaditos/${slug}.jpg`];

const lista = [
  ["Amber", "amber", "nena"],
  ["Bauti", "bauti", "nene"],
  ["Beni", "beni", "nene"],
  ["Benja", "benja", "nene"],
  ["Delfi", "delfi", "nena"],
  ["Elo", "elo", "nena"],
  ["Emi", "emi", "nene"],
  ["Emma O", "emma-o", "nena"],
  ["Emma S", "emma-s", "nena"],
  ["Faruk", "faruk", "nene"],
  ["Fausti", "fausti", "nena"],
  ["Feli", "feli", "nene"],
  ["Isa", "isa", "nena"],
  ["Jorge", "jorge", "nene"],
  ["Jose", "jose", "nene"],
  ["Josefina", "josefina", "nena"],
  ["Juli", "juli", "nena"],
  ["Julio", "julio", "nene"],
  ["Magali", "magali", "nena"],
  ["Maite", "maite", "nena"],
  ["Mauri", "mauri", "nene"],
  ["Milton", "milton", "nene"],
  ["Noah", "noah", "nene"],
  ["Rena", "rena", "nena"],
  ["Rosario", "rosario", "nena"],
  ["Santi", "santi", "nene"],
  ["Valen", "valen", "nene"],
  ["Yuli", "yuli", "nena"],
];

export const egresaditos = lista.map(([nombre, slug, tipo]) => ({
  nombre,
  slug,
  tipo,
  foto: foto(slug),
}));

export const evento = {
  fecha: new Date("2026-12-13T18:00:00-03:00"),
  fechaTexto: "Domingo 13 de diciembre de 2026",
  horaTexto: "A partir de las 18:00 hs.",
  lugar: "OCTACAMP",
  mapsUrl: "https://www.google.com/maps?q=-23.3292877,-64.2159165&z=17&hl=es",
  mapsEmbed: "https://www.google.com/maps?q=-23.3292877,-64.2159165&z=16&hl=es&output=embed",
};
