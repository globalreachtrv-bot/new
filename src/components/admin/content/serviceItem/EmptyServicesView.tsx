
interface EmptyServicesViewProps {
  isEnglish: boolean;
}

export const EmptyServicesView = ({ isEnglish }: EmptyServicesViewProps) => {
  return (
    <div className="text-center p-6 border border-dashed rounded-md">
      <p className="text-gray-500 font-tajawal">
        {isEnglish 
          ? "No services added yet. Click 'Add Service' to create one." 
          : "لم تتم إضافة خدمات حتى الآن. انقر على 'إضافة خدمة' لإنشاء واحدة."}
      </p>
    </div>
  );
};
