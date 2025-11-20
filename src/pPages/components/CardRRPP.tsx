import type { Rrpp } from "../../mocks/rrpp.mock";

interface Props extends Omit<Rrpp, "id"> {}

export const CardRRPP = ({ name, instagram }: Props) => {
  return (
    <>
      <a
        href={instagram}
        target="_blank"
        rel="noopener noreferrer"
        className={`
        bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3
        flex flex-col items-center justify-center group hover:bg-white/10 hover:border-white/30 
        transition-all active:scale-95 duration-300
      `}
      >
        <span className="text-1xl text-center font-bold font-display bg-clip-text text-white bg-linear-to-b">
          {name}
        </span>
      </a>
    </>
  );
};
