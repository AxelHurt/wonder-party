import type { LucideIcon } from "lucide-react";

interface Btns {
  icon: LucideIcon | React.ElementType; // Acepta un icono de Lucide
  text: string;
  color: string; // Clases de Tailwind para el color (ej: "text-pink-400")
  href: string;
}

export const LinkButton = ({ icon: Icon, text, color, href }: Btns) => {
  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 w-full py-4 rounded-xl border border-white/10 bg-black/40 hover:bg-white/10 active:scale-95 transition-all duration-200"
      >
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="text-sm font-medium tracking-wide text-gray-200">
          {text}
        </span>
      </a>
    </>
  );
};
