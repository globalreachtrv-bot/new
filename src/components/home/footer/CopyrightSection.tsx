
interface CopyrightSectionProps {
  copyright: string;
}

export const CopyrightSection = ({ copyright }: CopyrightSectionProps) => {
  return (
    <div className="mb-4">
      <p className="text-white/60 font-tajawal text-sm">
        {copyright}
      </p>
      <div className="flex justify-center mt-2 space-x-3 text-xs text-white/40">
        <a href="#" className="hover:text-white/80 transition-colors">Privacy Policy</a>
        <span>•</span>
        <a href="#" className="hover:text-white/80 transition-colors">Terms of Service</a>
      </div>
    </div>
  );
};
