
import { Instagram, X } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 py-6 bg-gradient-to-t from-black/80 to-transparent">
      <div className="container mx-auto">
        <div className="flex justify-center gap-6">
          <a
            href="https://www.instagram.com/fursanajd/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            <Instagram className="w-6 h-6 text-white" />
          </a>
          <a
            href="https://x.com/fursnajd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </a>
        </div>
      </div>
    </footer>
  );
};
