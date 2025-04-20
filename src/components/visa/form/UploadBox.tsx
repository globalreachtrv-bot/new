
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload } from "lucide-react";

interface UploadBoxProps {
  travelerId: number;
  isEnglish: boolean;
  uploadedFile?: File;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>, travelerId: number) => void;
  uploadInstructions: string;
  uploadFormat: string;
}

export const UploadBox = ({ 
  travelerId, 
  isEnglish, 
  uploadedFile, 
  onFileChange,
  uploadInstructions,
  uploadFormat
}: UploadBoxProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={`passport-upload-${travelerId}`}>
        {isEnglish ? 
          `Passport Photo - Traveler ${travelerId + 1}` : 
          `صورة جواز السفر - المسافر ${travelerId + 1}`}
      </Label>
      <div className="flex justify-center">
        <div className="mt-2 rounded-lg border border-dashed border-gray-300 px-2 py-4 w-64">
          <div className="text-center">
            <Upload className="mx-auto h-8 w-8 text-gray-400" />
            <div className="mt-2 flex text-sm leading-6 text-gray-600">
              <label
                htmlFor={`passport-upload-${travelerId}`}
                className="relative cursor-pointer rounded-md bg-white font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 hover:text-primary/80"
              >
                <span className="text-xs">{uploadInstructions}</span>
                <Input
                  id={`passport-upload-${travelerId}`}
                  name={`passport-upload-${travelerId}`}
                  type="file"
                  className="sr-only"
                  accept="image/*,.pdf"
                  onChange={(e) => onFileChange(e, travelerId)}
                />
              </label>
            </div>
            <p className="text-xs leading-5 text-gray-600">{uploadFormat}</p>
            {uploadedFile && (
              <p className="mt-1 text-xs text-gray-600">
                {uploadedFile.name}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
