
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface BilingualInputProps {
  label: string;
  valueEn: string;
  valueAr: string;
  onChange: (language: 'en' | 'ar', value: string) => void;
  isTextarea?: boolean;
  isEnglish: boolean;
}

export const BilingualInput = ({ 
  label, 
  valueEn, 
  valueAr, 
  onChange, 
  isTextarea = false,
  isEnglish 
}: BilingualInputProps) => {
  const InputComponent = isTextarea ? Textarea : Input;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <Label className="font-tajawal">
          {isEnglish ? `${label} (English)` : `${label} (بالإنجليزية)`}
        </Label>
        <InputComponent
          value={valueEn}
          onChange={(e) => onChange('en', e.target.value)}
          className="font-tajawal mt-2"
        />
      </div>
      <div>
        <Label className="font-tajawal">
          {isEnglish ? `${label} (Arabic)` : `${label} (بالعربية)`}
        </Label>
        <InputComponent
          value={valueAr}
          onChange={(e) => onChange('ar', e.target.value)}
          className="font-tajawal mt-2"
        />
      </div>
    </div>
  )
}
