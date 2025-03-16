
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { MenuItem, HeaderSettings, WebsiteContent, ExternalLink, ContentSection } from '@/types/admin';
import { Json } from '@/integrations/supabase/types';

export function useAdminData(isEnglish: boolean) {
  const [loading, setLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [headerSettings, setHeaderSettings] = useState<HeaderSettings | null>(null);
  const [newLogo, setNewLogo] = useState<File | null>(null);
  const [newsItems, setNewsItems] = useState<string[]>([]);
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>({});
  const [externalLinks, setExternalLinks] = useState<ExternalLink[]>([]);

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      try {
        // Fetch menu items
        const { data: menuData, error: menuError } = await supabase
          .from('menu_items')
          .select('*')
          .order('order_index');
        
        if (menuError) throw menuError;
        setMenuItems(menuData || []);

        // Fetch header settings
        const { data: headerData, error: headerError } = await supabase
          .from('header_settings')
          .select('*')
          .single();
        
        if (headerError && headerError.code !== 'PGRST116') throw headerError;
        setHeaderSettings(headerData);

        // Fetch news items
        const { data: newsData, error: newsError } = await supabase
          .from('news_items')
          .select('content')
          .eq('is_english', isEnglish);
        
        if (newsError) throw newsError;
        setNewsItems(newsData?.map(item => item.content) || []);

        // Fetch website content
        const { data: contentData, error: contentError } = await supabase
          .from('website_content')
          .select('*');
        
        if (contentError) throw contentError;
        
        const contentObj: WebsiteContent = {};
        contentData?.forEach(item => {
          // Safely cast the JSON content to ContentSection type
          const contentValue = item.content as Json;
          // Make sure the content is not a string or null before treating it as an object
          if (contentValue && typeof contentValue === 'object' && !Array.isArray(contentValue)) {
            contentObj[item.section] = contentValue as unknown as ContentSection;
          }
        });
        
        setWebsiteContent(contentObj);

        // Fetch external links
        const { data: linksData, error: linksError } = await supabase
          .from('external_links')
          .select('*');
        
        if (linksError) throw linksError;
        setExternalLinks(linksData || []);

      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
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
}
