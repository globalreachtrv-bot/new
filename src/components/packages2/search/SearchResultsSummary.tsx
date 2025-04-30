
interface SearchResultsSummaryProps {
  query: string;
  resultsCount: number;
  onClearSearch: () => void;
}

export const SearchResultsSummary = ({ query, resultsCount, onClearSearch }: SearchResultsSummaryProps) => {
  if (!query) return null;

  return (
    <div className="mt-2 text-sm text-white/70 text-right">
      {resultsCount === 0 ? (
        <p>لم يتم العثور على نتائج لـ "{query}"</p>
      ) : (
        <p>تم العثور على {resultsCount} باقة لـ "{query}"</p>
      )}
    </div>
  );
};
