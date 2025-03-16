
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { MenuItem, HeaderSettings, WebsiteContent, ContentSection, ExternalLink } from "@/types/admin";

export const useAdminData = (isEnglish: boolean) => {
  const [loading, setLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [headerSettings, setHeaderSettings] = useState<HeaderSettings | null>(null);
  const [newLogo, setNewLogo] = useState<File | null>(null);
  const [newsItems, setNewsItems] = useState<string[]>([]);
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>({});
  const [externalLinks, setExternalLinks] = useState<ExternalLink[]>([]);

  // Create storage bucket for logos if it doesn't exist
  const createLogosBucket = async () => {
    try {
      const { data, error } = await supabase.storage.getBucket('logos');
      
      if (error && error.message.includes('does not exist')) {
        await supabase.storage.createBucket('logos', {
          public: true,
          fileSizeLimit: 1024 * 1024 * 2 // 2MB
        });
        console.log('Created logos bucket');
      }
    } catch (error) {
      console.error('Error checking/creating logos bucket:', error);
    }
  };

  const fetchExternalLinks = async () => {
    const { data, error } = await supabase
      .from('external_links')
      .select('*')
      .order('key', { ascending: true });

    if (error) {
      console.error('Error fetching external links:', error);
      return;
    }

    setExternalLinks(data);
  };

  const fetchCurrentNews = async () => {
    const { data, error } = await supabase
      .from('news_items')
      .select('content')
      .eq('is_english', isEnglish)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching news:', error);
      return;
    }

    setNewsItems(data.map(item => item.content));
  };

  const fetchMenuItems = async () => {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error fetching menu items:', error);
      return;
    }

    setMenuItems(data);
  };

  const fetchHeaderSettings = async () => {
    const { data, error } = await supabase
      .from('header_settings')
      .select('*')
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No header settings found, create default
        const defaultSettings = {
          company_name_en: 'Travel Agency',
          company_name_ar: 'وكالة سفر',
          logo_url: ''
        };

        const { data: newData, error: insertError } = await supabase
          .from('header_settings')
          .insert(defaultSettings)
          .select()
          .single();

        if (insertError) {
          console.error('Error creating default header settings:', insertError);
          return;
        }

        setHeaderSettings(newData);
      } else {
        console.error('Error fetching header settings:', error);
      }
      return;
    }

    setHeaderSettings(data);
  };

  const fetchWebsiteContent = async () => {
    const { data, error } = await supabase
      .from('website_content')
      .select('*');

    if (error) {
      console.error('Error fetching website content:', error);
      return;
    }

    if (data) {
      const contentMap: WebsiteContent = {};
      data.forEach(item => {
        if (item.content && typeof item.content === 'object') {
          contentMap[item.section] = item.content as ContentSection;
        }
      });
      setWebsiteContent(contentMap);
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      await createLogosBucket();
      await Promise.all([
        fetchCurrentNews(),
        fetchMenuItems(),
        fetchHeaderSettings(),
        fetchWebsiteContent(),
        fetchExternalLinks()
      ]);
      setLoading(false);
    };

    fetchAllData();
  }, [isEnglish]);

  return {
    loading,
    menuItems,
    setMenuItems,
    headerSettings,
    setHeaderSettings,
    newLogo,
    setNewLogo,
    newsItems,
    setNewsItems,
    websiteContent,
    setWebsiteContent,
    externalLinks,
    setExternalLinks
  };
};
