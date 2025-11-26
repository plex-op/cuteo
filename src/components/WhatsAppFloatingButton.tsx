import { MessageCircle } from "lucide-react";

export default function WhatsAppFloatingButton() {
  return (
    <a
      href="https://wa.link/lw77w6"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed bottom-4 right-4 z-50
        flex items-center gap-2
        bg-green-600 hover:bg-green-700
        text-white font-semibold
        px-4 py-3
        rounded-full shadow-lg shadow-green-600/40
        transition-transform transition-colors
        hover:scale-105
        md:bottom-6 md:right-6
      "
      aria-label="Chat on WhatsApp"
    >
      <div className="">
        <MessageCircle className="w-5 h-5 flex" />
        <span className="text-sm">WhatsApp</span>
      </div>
    </a>
  );
}
