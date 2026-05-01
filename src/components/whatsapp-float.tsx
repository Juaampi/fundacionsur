import { MessageCircleMore } from "lucide-react";

import { contactInfo } from "@/services/site-content";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${contactInfo.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#20c863] text-white shadow-[0_18px_35px_rgba(32,200,99,0.35)] transition hover:scale-[1.04]"
    >
      <MessageCircleMore className="h-7 w-7" />
    </a>
  );
}
