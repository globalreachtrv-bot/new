
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { z } from "zod";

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
    
    try {
      // Validate form data
      const schema = z.object({
        name: z.string().min(3, { message: "Name must be at least 3 characters" }),
        people: z.string().min(1, { message: "Number of people is required" }),
        date: z.string().min(1, { message: "Date is required" }),
        mobile: z.string().min(10, { message: "Valid mobile number is required" }),
        email: z.string().email().optional().or(z.literal(""))
      });
      
      schema.parse(formData);
      
      // Submit if validation passes
      onSubmit(formData);
      
      // Show success message
      toast.success("Booking submitted successfully!");
      
      // Reset form
      setFormData({
        name: "",
        people: "",
        date: "",
        mobile: "",
        email: ""
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Display first error message
        toast.error(error.errors[0].message);
      } else {
        toast.error("An error occurred while submitting the form");
      }
    }
  };

  return (
    <Card className="bg-white/10 backdrop-blur-lg border border-white/10 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl text-center text-white font-tajawal">
          {formLabels.submit}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              placeholder={formLabels.name}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
              className="bg-white/5 border-white/10 text-white h-12 font-tajawal"
            />
          </div>
          
          <div className="space-y-2">
            <Input
              type="number"
              placeholder={formLabels.people}
              value={formData.people}
              onChange={(e) => setFormData({...formData, people: e.target.value})}
              required
              min="1"
              max="10"
              className="bg-white/5 border-white/10 text-white h-12 font-tajawal"
            />
          </div>
          
          <div className="space-y-2">
            <Input
              type="date"
              placeholder={formLabels.date}
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              required
              className="bg-white/5 border-white/10 text-white h-12 font-tajawal"
            />
          </div>
          
          <div className="space-y-2">
            <Input
              type="tel"
              placeholder={formLabels.mobile}
              value={formData.mobile}
              onChange={(e) => setFormData({...formData, mobile: e.target.value})}
              required
              className="bg-white/5 border-white/10 text-white h-12 font-tajawal"
            />
          </div>
          
          <div className="space-y-2">
            <Input
              type="email"
              placeholder={formLabels.email}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-white/5 border-white/10 text-white h-12 font-tajawal"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-12 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all duration-300 font-tajawal"
          >
            {formLabels.submit}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
