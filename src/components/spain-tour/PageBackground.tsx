
interface PageBackgroundProps {
  children: React.ReactNode;
}

export const PageBackground = ({ children }: PageBackgroundProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-amber-900 to-gray-900">
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/6f687ff7-94ec-46da-9bed-a449e768d9db.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          {children}
        </div>
      </div>
    </div>
  );
};
