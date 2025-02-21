
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ServiceData } from "../types/headers";

interface ServiceInputGroupProps {
  id: string;
  title: string;
  values: ServiceData;
  onChange: (field: keyof ServiceData, value: string) => void;
  placeholder?: string;
}

export const ServiceInputGroup = ({
  id,
  title,
  values,
  onChange,
  placeholder
}: ServiceInputGroupProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label htmlFor={`${id}-en`}>{title} (English)</Label>
        <Input
          id={`${id}-en`}
          value={values.titleEn}
          onChange={(e) => onChange('titleEn', e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-ar`}>{title} (Arabic)</Label>
        <Input
          id={`${id}-ar`}
          value={values.titleAr}
          onChange={(e) => onChange('titleAr', e.target.value)}
          className="text-right"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-link`}>Link</Label>
        <Input
          id={`${id}-link`}
          value={values.link}
          onChange={(e) => onChange('link', e.target.value)}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
};
