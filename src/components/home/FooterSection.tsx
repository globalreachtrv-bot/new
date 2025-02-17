
import { Instagram, Twitter } from "lucide-react";

export const FooterSection = () => {
  return (
    <footer className="py-12 bg-black/80">
      <div className="container mx-auto">
        {/* Social Media Icons */}
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4">
          <a
            href="https://twitter.com/fursnajd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            aria-label="تويتر"
          >
            <Twitter className="w-6 h-6 text-white" />
          </a>
          <a
            href="https://t.me/fursnajd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            aria-label="تلغرام"
          >
            <svg 
              className="w-6 h-6 text-white"
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M21.633 3.373c-.17-.135-.387-.2-.605-.18l-19.093 2.967c-.322.037-.556.33-.526.652.029.322.304.563.627.542l4.334-.667-.667 8.67c-.044.667.177 1.302.607 1.732.429.429 1.016.667 1.643.667h11.333c.607 0 1.149-.459 1.224-1.061l1.334-13.333c.029-.235-.059-.459-.211-.607zM18.667 16.333h-11.333c-.296 0-.563-.118-.755-.311-.192-.192-.281-.429-.266-.681l.667-8.667 12.444-1.926-1.334 13.333c0 .133-.118.252-.252.252z"/>
            </svg>
          </a>
          <a
            href="https://www.instagram.com/fursanajd/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            aria-label="إنستغرام"
          >
            <Instagram className="w-6 h-6 text-white" />
          </a>
          <a
            href="https://snapchat.com/add/fursnajd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            aria-label="سناب شات"
          >
            <svg
              className="w-6 h-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.7 14.78c-.12.28-.29.53-.49.74-.2.21-.45.38-.73.5-.28.12-.58.18-.89.18-.31 0-.61-.06-.89-.18-.28-.12-.53-.29-.73-.5-.2-.21-.37-.46-.49-.74-.12-.28-.18-.58-.18-.89 0-.31.06-.61.18-.89.12-.28.29-.53.49-.74.2-.21.45-.38.73-.5.28-.12.58-.18.89-.18.31 0 .61.06.89.18.28.12.53.29.73.5.2.21.37.46.49.74.12.28.18.58.18.89 0 .31-.06.61-.18.89z"/>
            </svg>
          </a>
          <a
            href="https://tiktok.com/@fursnajd"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
            aria-label="تيك توك"
          >
            <svg 
              className="w-6 h-6 text-white"
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
            </svg>
          </a>
        </div>
        
        <div className="text-center">
          <p className="text-white/80 font-tajawal text-sm">
            © 2025 فرسان نجد للسياحة والسفر fursnajd
          </p>
        </div>
      </div>
    </footer>
  );
};
