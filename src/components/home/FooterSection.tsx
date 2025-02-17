
import { Instagram, X } from "lucide-react";

export const FooterSection = () => {
  return (
    <footer className="py-12 bg-black/80">
      <div className="container mx-auto text-center">
        <div className="flex justify-center gap-6 mb-6">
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
        <p className="text-white/80 font-tajawal text-sm">
          © 2025 فرسان نجد للسياحة والسفر fursnajd
        </p>
      </div>
    </footer>
  );
};
