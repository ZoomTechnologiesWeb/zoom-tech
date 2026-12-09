import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <div className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-5 sm:bottom-5">
      <span
        className="soft-pulse pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25d366]/35"
        aria-hidden="true"
      />
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ZOOM TECHNOLOGIES on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_16px_35px_-10px_rgba(37,211,102,0.65)] transition duration-300 ease-out hover:scale-105 hover:bg-[#20bd5a]"
      >
        <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
      </a>
      <span className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 rounded-xl bg-navy-950 px-3.5 py-2 text-[12.5px] font-medium whitespace-nowrap text-white opacity-0 shadow-card transition duration-300 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
    </div>
  );
}
