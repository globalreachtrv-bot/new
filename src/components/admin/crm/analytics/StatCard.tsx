
import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: ReactNode;
  color: "blue" | "green" | "purple" | "yellow" | "red";
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  trend,
  icon,
  color,
}) => {
  const getColorClass = () => {
    switch (color) {
      case "blue":
        return "bg-blue-100 text-blue-600";
      case "green":
        return "bg-green-100 text-green-600";
      case "purple":
        return "bg-purple-100 text-purple-600";
      case "yellow":
        return "bg-yellow-100 text-yellow-600";
      case "red":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getTrendColor = () => {
    return trend === "up" ? "text-green-500" : "text-red-500";
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-tajawal">{title}</p>
          <h4 className="text-2xl font-bold mt-1 font-tajawal">{value}</h4>
        </div>
        <div className={`p-3 rounded-full ${getColorClass()}`}>{icon}</div>
      </div>
      <div className="flex items-center mt-4">
        <span className={`flex items-center ${getTrendColor()} text-sm font-medium`}>
          {trend === "up" ? (
            <TrendingUp className="w-4 h-4 mr-1" />
          ) : (
            <TrendingDown className="w-4 h-4 mr-1" />
          )}
          {change}
        </span>
        <span className="ml-1 text-sm text-gray-500 font-tajawal">vs last month</span>
      </div>
    </Card>
  );
};
