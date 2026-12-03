import Icon from "./Icon";
import { waLink } from "../data/siteData";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-4 right-4 z-30 grid h-14 w-14 animate-pop place-items-center rounded-full bg-emerald-500 text-white shadow-xl transition-transform hover:scale-110 hover:bg-emerald-600 sm:bottom-6 sm:right-6"
    >
      <span
        className="absolute inset-0 animate-pulse-wa rounded-full"
        aria-hidden="true"
      />
      <Icon name="chat" className="relative h-7 w-7" />
    </a>
  );
}
