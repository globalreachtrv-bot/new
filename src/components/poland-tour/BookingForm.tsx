
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface FormLabels {
  name: string;
  people: string;
  date: string;
  mobile: string;
  email: string;
  submit: string;
}

interface BookingFormProps {
  formLabels: FormLabels;
  onSubmit: (formData: any) => void;
}

export const BookingForm = ({ formLabels, onSubmit }: BookingFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    people: "",
    date: "",
    mobile: "",
    email: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: "",
      people: "",
      date: "",
      mobile: "",
      email: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        placeholder={formLabels.name}
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        required
        className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
      />
      <Input
        type="number"
        placeholder={formLabels.people}
        value={formData.people}
        onChange={(e) => setFormData({...formData, people: e.target.value})}
        required
        className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
      />
      <Input
        type="date"
        placeholder={formLabels.date}
        value={formData.date}
        onChange={(e) => setFormData({...formData, date: e.target.value})}
        required
        className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
      />
      <Input
        type="tel"
        placeholder={formLabels.mobile}
        value={formData.mobile}
        onChange={(e) => setFormData({...formData, mobile: e.target.value})}
        required
        className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
      />
      <Input
        type="email"
        placeholder={formLabels.email}
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
      />
      <Button 
        type="submit" 
        className="w-full h-12 text-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-tajawal"
      >
        {formLabels.submit}
      </Button>
    </form>
  );
};
