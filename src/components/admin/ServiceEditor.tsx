
import { useContext } from "react";
import { LanguageContext } from "@/App";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export function ServiceEditor() {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-tajawal mb-6">
          {isEnglish ? "Service Editor" : "محرر الخدمات"}
        </h2>
        
        <p className="text-gray-600 font-tajawal mb-6">
          {isEnglish 
            ? "The Content Editor section provides full control over homepage content. You can manage all homepage sections there." 
            : "يوفر قسم محرر المحتوى تحكمًا كاملاً في محتوى الصفحة الرئيسية. يمكنك إدارة جميع أقسام الصفحة الرئيسية هناك."}
        </p>
        
        <Button 
          onClick={() => navigate("/admin/home")}
          className="font-tajawal"
        >
          {isEnglish ? "Go to Content Editor" : "الذهاب إلى محرر المحتوى"}
        </Button>
      </div>
    </Card>
  );
}
