
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PersonalInfoFieldsProps {
  formData: {
    firstName: string;
    lastName: string;
    numberOfTravellers: string;
    phone: string;
    email: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  text: {
    firstName: string;
    lastName: string;
    numberOfTravellers: string;
    phoneNumber: string;
    emailAddress: string;
  };
}

export const PersonalInfoFields = ({ formData, handleInputChange, text }: PersonalInfoFieldsProps) => {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="firstName">{text.firstName}</Label>
        <Input 
          id="firstName" 
          className="font-tajawal" 
          required 
          value={formData.firstName}
          onChange={handleInputChange}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lastName">{text.lastName}</Label>
        <Input 
          id="lastName" 
          className="font-tajawal" 
          required 
          value={formData.lastName}
          onChange={handleInputChange}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="numberOfTravellers">{text.numberOfTravellers}</Label>
        <Input 
          id="numberOfTravellers" 
          type="number" 
          min="1"
          max="10"
          className="font-tajawal" 
          required 
          value={formData.numberOfTravellers}
          onChange={handleInputChange}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">{text.phoneNumber}</Label>
        <Input 
          id="phone" 
          type="tel" 
          className="font-tajawal" 
          required 
          value={formData.phone}
          onChange={handleInputChange}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">{text.emailAddress}</Label>
        <Input 
          id="email" 
          type="email" 
          className="font-tajawal" 
          required 
          value={formData.email}
          onChange={handleInputChange}
        />
      </div>
    </>
  );
};
