
import { FormField } from "@/components/ui/form";
import { User } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";

interface FullNameFieldProps {
  form: UseFormReturn<FormValues>;
  label: string;
  placeholder: string;
}

export const FullNameField = ({ form, label, placeholder }: FullNameFieldProps) => {
  return (
    <div className="relative">
      <label className="block text-white mb-2 font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          {...form.register("fullName")}
          placeholder={placeholder}
          className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">
          <User className="w-5 h-5" />
        </div>
      </div>
      {form.formState.errors.fullName && (
        <p className="text-red-400 text-sm mt-1">
          {form.formState.errors.fullName.message}
        </p>
      )}
    </div>
  );
};
