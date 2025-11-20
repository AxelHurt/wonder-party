export interface Data {
  id: number;
  date: string;
  label: string;
  color: "fuchsia" | "cyan"; // Solo permitimos estos dos colores
  link: string;
}

export const dateData: Data[] = [
  {
    id: 1,
    date: "24",
    label: "Navidad",
    color: "fuchsia",
    link: "https://wa.me/3482416838?text=Hola!%20Quiero%20mi%20ticket%20para%20Wonder%20edicion%20Navidad%20",
  },
  {
    id: 2,
    date: "31",
    label: "Año Nuevo",
    color: "cyan",
    link: "https://wa.me/3482416838?text=Hola!%20Quiero%20mi%20ticket%20para%20Wonder%20edicion%20Año%20Nuevo%20",
  },
];
