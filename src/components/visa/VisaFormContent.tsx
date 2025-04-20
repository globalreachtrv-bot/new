
import { nationalities, translations } from "./visaFormData";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { UploadBox } from "./form/UploadBox";
import { PersonalInfoFields } from "./form/PersonalInfoFields";
import { TravelDatePicker } from "./form/TravelDatePicker";
import { NationalitySelect } from "./form/NationalitySelect";
import { SubmitButton } from "./form/SubmitButton";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface UploadedFile {
  file: File;
  travelerId: number;
}

interface VisaFormContentProps {
  visaType: string | undefined;
  isEnglish: boolean;
}

export const VisaFormContent = ({ visaType, isEnglish }: VisaFormContentProps) => {
  const [date, setDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    numberOfTravellers: "1",
    nationality: "",
    phone: "",
    email: "",
  });

  const text = translations[isEnglish ? 'en' : 'ar'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    
    // Reset uploaded files when number of travelers changes
    if (id === 'numberOfTravellers') {
      setUploadedFiles([]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, travelerId: number) => {
    if (e.target.files && e.target.files[0]) {
      const newFile = e.target.files[0];
      
      setUploadedFiles(prev => {
        // Remove any existing file for this traveler
        const filtered = prev.filter(f => f.travelerId !== travelerId);
        return [...filtered, { file: newFile, travelerId }];
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const photoPaths: string[] = [];

      // Upload each passport photo
      for (const uploadedFile of uploadedFiles) {
        if (uploadedFile.file) {
          const formData = new FormData();
          formData.append('file', uploadedFile.file);

          const { data, error: uploadError } = await supabase.functions.invoke('upload-passport-photo', {
            body: formData,
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });

          if (uploadError) {
            console.error('Upload error:', uploadError);
            throw new Error('Failed to upload passport photo');
          }

          if (data?.filePath) {
            photoPaths.push(data.filePath);
          }
        }
      }

      // Send the email with all the data
      const submissionData = {
        ...formData,
        visaType,
        travelDate: date?.toISOString(),
        passportPhotoPaths: photoPaths,
        formType: 'Visa Application'
      };

      console.log('Submitting data:', submissionData);

      const { error: emailError } = await supabase.functions.invoke('send-booking-email', {
        body: submissionData
      });

      if (emailError) {
        console.error('Email error:', emailError);
        throw emailError;
      }

      toast.success(isEnglish ? 
        "Visa application submitted successfully!" : 
        "تم تقديم طلب التأشيرة بنجاح!"
      );

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        numberOfTravellers: "1",
        nationality: "",
        phone: "",
        email: "",
      });
      setDate(undefined);
      setUploadedFiles([]);

    } catch (error) {
      console.error('Error submitting visa application:', error);
      toast.error(isEnglish ? 
        "Error submitting application. Please try again." : 
        "خطأ في تقديم الطلب. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderUploadBoxes = () => {
    const numberOfTravellers = parseInt(formData.numberOfTravellers) || 1;
    const boxes = [];

    for (let i = 0; i < numberOfTravellers; i++) {
      const uploadedFile = uploadedFiles.find(f => f.travelerId === i);
      
      boxes.push(
        <UploadBox
          key={i}
          travelerId={i}
          isEnglish={isEnglish}
          uploadedFile={uploadedFile?.file}
          onFileChange={handleFileChange}
          uploadInstructions={text.uploadInstructions}
          uploadFormat={text.uploadFormat}
        />
      );
    }

    return boxes;
  };

  return (
    <Card className="max-w-2xl mx-auto p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <PersonalInfoFields 
          formData={formData} 
          handleInputChange={handleInputChange} 
          text={text} 
        />

        <TravelDatePicker 
          date={date} 
          setDate={setDate} 
          travelDateLabel={text.travelDate} 
          selectDateText={text.selectDate} 
        />

        <NationalitySelect 
          nationality={formData.nationality} 
          onNationalityChange={(value) => setFormData(prev => ({ ...prev, nationality: value }))} 
          nationalities={nationalities} 
          isEnglish={isEnglish} 
          nationalityLabel={text.nationality}
          selectNationalityText={text.selectNationality}
        />

        {/* Dynamic upload boxes */}
        <div className="space-y-6">
          {renderUploadBoxes()}
        </div>

        <SubmitButton isSubmitting={isSubmitting} submitText={text.submit} />
      </form>
    </Card>
  );
};
