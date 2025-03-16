
interface EmptyPackagesViewProps {
  isEnglish: boolean;
}

export const EmptyPackagesView = ({ isEnglish }: EmptyPackagesViewProps) => {
  return (
    <div className="text-center p-8 border border-dashed rounded-md bg-gray-50">
      <p className="text-gray-600 font-tajawal text-lg mb-2">
        {isEnglish 
          ? "No offers or deals added yet. Click 'Add Card' to create one." 
          : "لم تتم إضافة عروض حتى الآن. انقر على 'إضافة بطاقة' لإنشاء واحدة."}
      </p>
      <p className="text-gray-500 font-tajawal text-sm">
        {isEnglish 
          ? "Your offers will appear here after you add them." 
          : "ستظهر العروض الخاصة بك هنا بعد إضافتها."}
      </p>
    </div>
  );
};
