
import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AirportSelectProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  airports: { value: string; label: string }[];
  required?: boolean;
}

export const AirportSelect: React.FC<AirportSelectProps> = ({
  label,
  placeholder,
  value,
  onChange,
  airports,
  required = false
}) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700 font-tajawal">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <Select 
        onValueChange={onChange}
        value={value}
      >
        <SelectTrigger className="font-tajawal">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {airports.map((airport) => (
            <SelectItem key={airport.value} value={airport.value}>
              {airport.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
