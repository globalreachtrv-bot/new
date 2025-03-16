
interface EmptyPackagesViewProps {
  isEnglish: boolean;
}

export const EmptyPackagesView = ({ isEnglish }: EmptyPackagesViewProps) => {
  return (
    <div className="text-center p-6 border border-dashed rounded-md">
      <p className="text-gray-500 font-tajawal">
        {isEnglish 
          ? "No deal cards added yet. Click 'Add Card' to create one." 
          : "لم تتم إضافة بطاقات عروض حتى الآن. انقر على 'إضافة بطاقة' لإنشاء واحدة."}
      </p>
    </div>
  );
};
