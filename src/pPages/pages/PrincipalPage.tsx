import { Header } from "../components/Header";
import { GridFechas } from "../components/GridFechas";
import { Destacado } from "../components/Destacado";
import { Links } from "../components/Links";
import { Footer } from "../components/Footer";
import { dateData } from "../../mocks/date.mock";
import { RRPP } from "../components/RRPP";
import { rrppData } from "../../mocks/rrpp.mock";

export const PrincipalPage = () => {
  return (
    <>
      <div className="min-h-screen flex flex-col relative text-white antialiased selection:bg-fuchsia-500 selection:text-white">
        {/* Fondo Animado */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-fuchsia-500 rounded-full blur-[80px] opacity-60 animate-float"></div>
          <div className="absolute bottom-[10%] -right-[10%] w-[60vw] h-[60vw] bg-blue-500 rounded-full blur-[80px] opacity-60 animate-float delay-neg-5"></div>
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
        </div>

        {/* Contenido Principal */}
        <main className="grow flex flex-col items-center justify-center px-6 py-12 w-full max-w-md mx-auto z-10 relative">
          <Header />

          <GridFechas data={dateData} />

          <Destacado />

          <Links />

          <RRPP rrpp={rrppData} />
        </main>

        <Footer />
      </div>
    </>
  );
};
