import { ArrowRight } from "lucide-react";

export const Destacado = () => {
  return (
    <>
      <div
        className="w-full mb-12 animate-fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        <a
          href="https://wa.me/3482416838?text=Hola,%20me%20interesa%20el%20combo%2024D%20y%2031D%20para%20la%20Wonder"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex items-center justify-between group hover:bg-white/10 hover:border-white/30  transition-all active:scale-95 duration-300"
        >
          <div className="flex flex-col text-left">
            <span className="text-xs text-white font-bold tracking-wider uppercase mb-1">
              Oferta Limitada
            </span>
            <div className="text-2xl font-bold font-display flex items-center gap-2">
              <span className="text-white">24D</span>
              <span className="text-white text-lg">x</span>
              <span className="text-white">31D</span>
            </div>
          </div>
          <div className="h-10 w-10 bg-linear-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform">
            <ArrowRight className="text-white w-5 h-5" />
          </div>
        </a>
      </div>
    </>
  );
};
