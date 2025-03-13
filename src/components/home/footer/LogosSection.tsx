
interface LogosSectionProps {
  altText: string;
}

export const LogosSection = ({ altText }: LogosSectionProps) => {
  return (
    <div>
      <div className="flex flex-wrap gap-4 justify-center">
        {/* Ministry of Tourism */}
        <img
          src="/lovable-uploads/db85381e-e66e-4d92-b1de-bd43d7d12fdc.png"
          alt="Ministry of Tourism"
          className="h-14 w-auto"
        />
        
        {/* Tourism Authority */}
        <img
          src="/lovable-uploads/53250239-dabd-422a-a97e-6f4e1b0e8a50.png"
          alt="Tourism Authority"
          className="h-14 w-auto"
        />
        
        {/* Ministry of Commerce */}
        <img
          src="/lovable-uploads/e853912d-561a-4ee6-a7d9-82fde2f8ab17.png"
          alt="Ministry of Commerce"
          className="h-14 w-auto"
        />
        
        {/* Fursan Najd Travel */}
        <img
          src="/lovable-uploads/e5fe00f1-38c8-4cfc-8555-f76e0e044fc1.png"
          alt="Fursan Najd Travel"
          className="h-14 w-auto"
        />
        
        {/* IATA */}
        <img
          src="/lovable-uploads/53b26d22-f6af-4d79-80a9-8cc60768fbec.png"
          alt="IATA"
          className="h-14 w-auto"
        />
      </div>
    </div>
  );
};
