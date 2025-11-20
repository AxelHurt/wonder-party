import { Instagram, MessageCircle, Ticket } from "lucide-react";
import { LinkButton } from "./LinkButton";

export const Links = () => {
  return (
    <>
      <div
        className="w-full flex flex-col gap-3 animate-fade-in-up"
        style={{ animationDelay: "0.3s" }}
      >
        <LinkButton
          icon={Ticket}
          text="Comprar Tickets Online"
          color="text-fuchsia-400"
          href="#"
        />

        <div className="grid grid-cols-2 gap-3">
          <LinkButton
            icon={Instagram}
            text="Instagram"
            color="text-pink-400"
            href="https://www.instagram.com/wonder.party_/"
          />
          <LinkButton
            icon={MessageCircle}
            text="WhatsApp"
            color="text-green-400"
            href="https://wa.me/3482416838"
          />
        </div>
      </div>
    </>
  );
};
