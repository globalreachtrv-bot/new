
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
      console.error('Error fetching header settings:', error);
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
        if (!item.content || Object.keys(item.content).length === 0) {
          if (item.section === 'deals') {
            contentMap[item.section] = {
              title: { en: "", ar: "" },
              packages: []
            };
          } else {
            contentMap[item.section] = {
              title: { en: "", ar: "" },
              items: []
            };
          }
        } else {
          const content = item.content as { [key: string]: unknown };
          if (typeof content === 'object' && content !== null) {
            const safeContent: ContentSection = {
              title: {
                en: typeof content.title === 'object' && content.title !== null 
                  ? String((content.title as any).en || "") 
                  : "",
                ar: typeof content.title === 'object' && content.title !== null 
                  ? String((content.title as any).ar || "") 
                  : ""
              },
              packages: Array.isArray((content as any).packages) 
                ? (content as any).packages 
                : undefined,
              items: Array.isArray((content as any).items) 
                ? (content as any).items 
                : undefined
            };
            contentMap[item.section] = safeContent;
          } else {
            contentMap[item.section] = {
              title: { en: "", ar: "" },
              items: []
            };
          }
        }
      });
      setWebsiteContent(contentMap);
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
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
