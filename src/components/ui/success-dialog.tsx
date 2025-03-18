
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { LanguageContext } from "@/App";

interface SuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
}

export function SuccessDialog({
  open,
  onOpenChange,
  title,
  description,
}: SuccessDialogProps) {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-white rounded-xl p-0 overflow-hidden max-w-md">
        <div className="bg-gradient-to-r from-[#33C3F0] to-blue-500 p-6">
          <AlertDialogHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="h-16 w-16 text-white" />
            </div>
            <AlertDialogTitle className="text-white text-2xl font-tajawal">
              {title || (isEnglish ? "Booking Confirmed!" : "تم تأكيد الحجز!")}
            </AlertDialogTitle>
          </AlertDialogHeader>
        </div>
        <div className="p-6">
          <AlertDialogDescription className="text-center text-base mb-4">
            {description || 
              (isEnglish 
                ? "Thank you for your booking! A confirmation email has been sent to your inbox with all the details." 
                : "شكرًا لك على حجزك! تم إرسال رسالة تأكيد إلى بريدك الإلكتروني مع جميع التفاصيل.")}
          </AlertDialogDescription>
          <div className="text-center text-sm text-gray-500 mb-4">
            {isEnglish 
              ? "Our team will review your booking and contact you shortly." 
              : "سيقوم فريقنا بمراجعة حجزك والاتصال بك قريبًا."}
          </div>
          <div className="flex justify-center">
            <Button 
              className="bg-gradient-to-r from-[#33C3F0] to-blue-500 hover:from-[#33C3F0]/90 hover:to-blue-600 transition-all duration-300 font-tajawal"
              onClick={() => onOpenChange(false)}
            >
              {isEnglish ? "Close" : "إغلاق"}
            </Button>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
