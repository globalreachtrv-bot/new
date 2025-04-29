
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

interface NavbarLogoProps {
  isEnglish: boolean;
}

export const NavbarLogo = ({ isEnglish }: NavbarLogoProps) => {
  const [companyName, setCompanyName] = useState({
    en: "Travel Agency",
    ar: "وكالة السفر"
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCompanyData = async () => {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('header_settings')
          .select('company_name_en, company_name_ar')
          .single();
        
        if (error) {
          console.error('Error fetching company data:', error);
          return;
        }

        if (data) {
          setCompanyName({
            en: data.company_name_en,
            ar: data.company_name_ar
          });
        }
      } catch (error) {
        console.error('Unexpected error fetching company data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCompanyData();
  }, []);

  return (
    <Link to="/" className="flex items-center">
      <span className="font-bold text-2xl font-tajawal text-primary">
        {isLoading ? (isEnglish ? "Loading..." : "جاري التحميل...") :
          (isEnglish ? companyName.en : companyName.ar)
        }
      </span>
    </Link>
  );
};
