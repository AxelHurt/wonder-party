import type { Rrpp } from "../../mocks/rrpp.mock";
import { CardRRPP } from "./CardRRPP";

interface Props {
  rrpp: Rrpp[];
}

export const RRPP = ({ rrpp }: Props) => {
  return (
    <>
      <h1 className="text-center animate-fade-in-up text-5xl font-black font-title tracking-wider wonder-title italic transform -skew-x-6 mt-10">
        RRPP
      </h1>
      <div className="h-1 w-24 bg-linear-to-r from-fuchsia-500 to-cyan-500 mx-auto mt-4 rounded-full"></div>
      <div
        className="w-full grid grid-cols-2 gap-2 animate-fade-in-up pt-6 "
        style={{ animationDelay: "0.1s" }}
      >
        {rrpp.map((item) => (
          <CardRRPP key={item.id} name={item.name} instagram={item.instagram} />
        ))}
      </div>
    </>
  );
};
