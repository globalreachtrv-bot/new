
interface IncludesProps {
  includes: string[];
  excludes: string[];
  isEnglish: boolean;
}

export const Includes = ({ includes, excludes, isEnglish }: IncludesProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      <div className="bg-white/95 p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-tajawal font-bold text-primary mb-4">
          {isEnglish ? "What's Included" : "يشمل العرض"}
        </h3>
        <ul className="space-y-2">
          {includes.map((item, index) => (
            <li key={index} className="flex items-center text-gray-700 font-tajawal">
              <span className="mr-2 text-accent">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white/95 p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl font-tajawal font-bold text-primary mb-4">
          {isEnglish ? "What's Not Included" : "لا يشمل العرض"}
        </h3>
        <ul className="space-y-2">
          {excludes.map((item, index) => (
            <li key={index} className="flex items-center text-gray-700 font-tajawal">
              <span className="mr-2 text-red-500">×</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
