
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "lucide-react";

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
  const socialIcons = [
    { Icon: TiktokIcon, href: "https://tiktok.com", label: "TikTok", color: "from-[#ff0050] to-[#00f2ea]" },
    { Icon: Instagram, href: "https://instagram.com", label: "Instagram", color: "from-[#833AB4] to-[#FD1D1D]" },
    { Icon: Twitter, href: "https://twitter.com", label: "Twitter", color: "from-[#1DA1F2] to-[#1DA1F2]" },
    { Icon: Facebook, href: "https://facebook.com", label: "Facebook", color: "from-[#4267B2] to-[#4267B2]" },
  ];

  return (
    <div className="flex items-center justify-center space-x-4">
      {socialIcons.map(({ Icon, href, label, color }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`w-12 h-12 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Icon size={20} />
        </motion.a>
      ))}
    </div>
  );
};
