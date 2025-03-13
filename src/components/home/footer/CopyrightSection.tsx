
interface CopyrightSectionProps {
  copyright: string;
}

export const CopyrightSection = ({ copyright }: CopyrightSectionProps) => {
  return (
    <div className="border-t border-white/20 pt-4 px-4">
      <p className="text-white/80 font-tajawal text-sm text-center">
        {copyright}
      </p>
    </div>
  );
};
