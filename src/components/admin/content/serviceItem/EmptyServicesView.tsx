
interface EmptyServicesViewProps {
  isEnglish: boolean;
}

export const EmptyServicesView = ({ isEnglish }: EmptyServicesViewProps) => {
  return (
    <div className="text-center p-8 border border-dashed rounded-md bg-gray-50">
      <p className="text-gray-600 font-tajawal text-lg mb-2">
        {isEnglish 
          ? "No services added yet. Click 'Add Service' to create one." 
          : "لم تتم إضافة خدمات حتى الآن. انقر على 'إضافة خدمة' لإنشاء واحدة."}
      </p>
      <p className="text-gray-500 font-tajawal text-sm">
        {isEnglish 
          ? "Your services will appear here after you add them." 
          : "ستظهر خدماتك هنا بعد إضافتها."}
      </p>
    </div>
  );
};
