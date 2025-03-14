
import { FormField } from "@/components/ui/form";
import { Users } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface GuestsFieldProps {
  form: UseFormReturn<FormValues>;
  label: string;
}

export const GuestsField = ({ form, label }: GuestsFieldProps) => {
  return (
    <div className="relative">
      <label className="block text-white mb-2 font-medium">
        {label}
      </label>
      <div className="relative">
        <select
          {...form.register("guests")}
          className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white appearance-none focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={num.toString()} className="text-gray-900">
              {num}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">
          <Users className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
