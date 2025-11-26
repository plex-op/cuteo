import { Phone, FileText } from "lucide-react";

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-lg border-t border-slate-200 md:hidden">
      <div className="flex justify-between">
        {/* Call Button */}
        <a
          href="tel:+917867013553"
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-1 text-center font-semibold flex items-center justify-center gap-2"
        >
          <Phone className="w-5 h-5" />
          Call Now
        </a>

        {/* Divider */}
        <div className="w-px bg-slate-200" />

        {/* Get Quote (scroll to form) */}
        <button
          onClick={() =>
            document
              .getElementById("quote-form")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="flex-1 bg-red-600 hover:bg-red-700 text-white py-1 text-center font-semibold flex items-center justify-center gap-2"
        >
          <FileText className="w-5 h-5" />
          Get Quote
        </button>
      </div>
    </div>
  );
}
