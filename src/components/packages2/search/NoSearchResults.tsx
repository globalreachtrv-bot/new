
interface NoSearchResultsProps {
  searchQuery: string;
  onResetSearch: () => void;
}

export const NoSearchResults = ({ searchQuery, onResetSearch }: NoSearchResultsProps) => {
  if (!searchQuery) return null;
  
  return (
    <div className="text-center p-8 bg-white/5 rounded-lg mt-4">
      <p className="text-lg font-medium text-white/70">لا توجد باقات متطابقة مع معايير البحث</p>
      <p className="text-sm text-white/50 mt-2">حاول استخدام كلمات مفتاحية أخرى أو تصفح جميع الباقات</p>
      <button 
        onClick={onResetSearch}
        className="mt-4 px-4 py-2 bg-[#33C3F0]/80 hover:bg-[#33C3F0] rounded-md text-white transition-colors"
      >
        عرض جميع الباقات
      </button>
    </div>
  );
};
