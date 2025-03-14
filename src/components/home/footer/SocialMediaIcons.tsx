
import { motion } from "framer-motion";
import { Facebook, Instagram, TiktokIcon, Twitter } from "lucide-react";

// Custom TikTok icon as it's not available in lucide-react
const TiktokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const SocialMediaIcons = () => {
  return (
    <div className="flex items-center justify-center md:justify-end space-x-4 mb-4 md:mb-0">
      {[
        { Icon: TiktokIcon, href: "https://tiktok.com", label: "TikTok" },
        { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
        { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
        { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
      ].map(({ Icon, href, label }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#F97316] hover:bg-[#FEC6A1] transition-colors duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Icon size={20} />
        </motion.a>
      ))}
    </div>
  );
};
