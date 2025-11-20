import type { Data } from "../../mocks/date.mock";
import { CardDate } from "./CardDate";

interface Props {
  data: Data[];
}

export const GridFechas = ({ data }: Props) => {
  return (
    <>
      <div
        className="w-full grid grid-cols-2 gap-4 mb-4 animate-fade-in-up"
        style={{ animationDelay: "0.1s" }}
      >
        {data.map((item) => (
          <CardDate
            key={item.id}
            date={item.date}
            label={item.label}
            color={item.color}
            link={item.link}
          />
        ))}
      </div>
    </>
  );
};
