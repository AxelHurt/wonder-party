import type { Data } from "../../mocks/date.mock";

interface Props extends Omit<Data, "id"> {}

export const CardDate = ({ date, label, color, link }: Props) => {
  const isFuchsia = color === "fuchsia";
  return (
    <>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`
        bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 
        flex flex-col items-center justify-center group hover:bg-white/10 hover:border-white/30 
        transition-all active:scale-95 duration-300
      `}
      >
        <span className="text-sm text-white mb-1">Diciembre</span>
        <span className="text-4xl font-bold font-display bg-clip-text text-white bg-linear-to-b">
          {date}
        </span>
        <div
          className={`
          mt-2 text-xs px-2 py-1 rounded border
          ${
            isFuchsia
              ? "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30"
              : "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
          }
        `}
        >
          {label}
        </div>
      </a>
    </>
  );
};
