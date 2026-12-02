import type { IconName } from "@/components/Icon";

/** Ruta de la foto de portada dentro de /public, por ejemplo "/photos/gabriel.jpg". */
export const heroPhoto: string | null = null; // ⚠️ Pendiente: colocar gabriel.jpeg en public/photos/

export const words = ["Tiempo", "Claridad", "Propósito", "Simplicidad"];

export type Service = { icon: IconName; title: string; text: string };

export const services: Service[] = [
  { icon: "zap", title: "Automatización de procesos", text: "Conecto tus herramientas y elimino lo repetitivo." },
  { icon: "chat", title: "Atención con IA", text: "Respuestas más ágiles para tus clientes." },
  { icon: "db", title: "Información ordenada", text: "Tus datos y reportes en un solo lugar." },
  { icon: "sync", title: "Flujos que corren solos", text: "Procesos que funcionan sin que los vigiles." },
];

export type Stage = {
  label: string;
  title: string;
  paragraphs: string[];
  tag: string;
  tagIcon: IconName;
  /** Rutas dentro de /public. Dejar en null hasta tener la foto real. */
  photos: (string | null)[];
  places: string[];
  /** Si true, las fotos se muestran completas (object-fit: contain) en vez de recortadas. */
  contain?: boolean;
};

export const stages: Stage[] = [
  {
    label: "El origen",
    title: "Un pueblo pequeño y mucha curiosidad",
    paragraphs: [
      "Nací en Macapo, un pequeño pueblo de Venezuela. Desde joven me llamó la atención la tecnología y estudié Ingeniería hasta el sexto semestre. La situación de mi país me obligó a detener los estudios y buscar otro camino.",
      "No era el final de mi historia. Era el comienzo de otra etapa.",
    ],
    tag: "Macapo, Venezuela",
    tagIcon: "pin",
    photos: ["/photos/macapo.jpeg"],
    places: ["Macapo"],
    contain: true,
  },
  {
    label: "Empezar de nuevo",
    title: "Una nueva vida en Perú",
    paragraphs: [
      "Llegué a Perú con el propósito de construir una nueva vida. Mi camino profesional comenzó en soporte técnico y TI dentro del sector de telecomunicaciones. Esa experiencia despertó mi interés por la programación, la automatización y las posibilidades de la tecnología para resolver problemas reales.",
    ],
    tag: "Soporte técnico y TI",
    tagIcon: "job",
    photos: ["/photos/peru1.jpeg", "/photos/peru2.jpeg"],
    places: ["Perú", "Perú"],
  },
  {
    label: "Ampliar la mirada",
    title: "Japón y la inteligencia artificial",
    paragraphs: [
      "Mi curiosidad por la innovación me llevó a Japón. Durante mi viaje en 2026 me interesé por el ecosistema de inteligencia artificial y por encuentros como AI EXPO NEO 2026, enfocados en las aplicaciones empresariales de la IA.",
    ],
    tag: "AI EXPO NEO 2026",
    tagIcon: "globe",
    photos: ["/photos/japon1.jpeg", "/photos/japon2.jpeg"],
    places: ["Japón", "Japón"],
  },
  {
    label: "El descubrimiento",
    title: "Hacer que las cosas funcionen mejor",
    paragraphs: [
      "Descubrí que lo mío no era solo programar, sino lograr que las cosas funcionen mejor. Muchas empresas pierden horas en tareas repetitivas que se pueden simplificar. Ahí encontré lo que quería hacer: convertir problemas cotidianos en procesos más sencillos.",
    ],
    tag: "Automatización e integración",
    tagIcon: "zap",
    photos: ["/photos/automatizacion.jpeg", "/photos/automatizacion2.jpeg"],
    places: ["Automatización", "Automatización"],
  },
  {
    label: "Hoy",
    title: "Detrás de Red Soluciones TI",
    paragraphs: [
      "Hoy ayudo a empresas y organizaciones a optimizar sus procesos con automatización e inteligencia artificial. También uso ese conocimiento para apoyar a organizaciones sociales que necesitan herramientas tecnológicas.",
    ],
    tag: "Empresas y organizaciones sociales",
    tagIcon: "compass",
    photos: ["/photos/hoy.jpeg", "/photos/hoy2.jpeg"],
    places: ["Hoy", "Hoy"],
  },
];

export type ClientCase = { img?: string; nombre: string; resultado: string };
/** Agregar solo casos reales. Mientras esté vacío, la sección no se muestra. */
export const cases: ClientCase[] = [];
