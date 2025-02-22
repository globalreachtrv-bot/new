
import { useContext, useState, useEffect } from "react";
import { LanguageContext } from "@/App";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { MenuSettings } from "@/components/admin/MenuSettings";
import { CompanySettings } from "@/components/admin/CompanySettings";
import { NewsSettings } from "@/components/admin/NewsSettings";
import { ContentSettings } from "@/components/admin/ContentSettings";

interface MenuItem {
  id: string;
  name_en: string;
  name_ar: string;
  link: string;
  order_index: number;
}

interface HeaderSettings {
  id: string;
  company_name_en: string;
  company_name_ar: string;
  logo_url: string;
}

interface ContentSection {
  title: {
    en: string;
    ar: string;
  };
  packages?: Array