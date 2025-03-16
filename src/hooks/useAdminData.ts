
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
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      setError(null);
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
          try {
            // Safely parse the content
            const contentSection = item.content as unknown as ContentSection;
            contentObj[item.section] = contentSection;
          } catch (err) {
            console.error(`Error parsing content for section ${item.section}:`, err);
            // Provide a default structure if parsing fails
            contentObj[item.section] = {
              title: { en: '', ar: '' },
              packages: [],
              items: []
            };
          }
        });
        
        console.log('Fetched website content:', contentObj);
        setWebsiteContent(contentObj);

        // Fetch external links
        const { data: linksData, error: linksError } = await supabase
          .from('external_links')
          .select('*');
        
        if (linksError) throw linksError;
        setExternalLinks(linksData || []);

      } catch (error: any) {
        console.error('Error fetching admin data:', error);
        setError(error.message || 'Error fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [isEnglish]);

  const saveContentSection = async (section: string, content: ContentSection) => {
    try {
      console.log('Saving content for section:', section, content);
      
      const { error } = await supabase
        .from('website_content')
        .update({ 
          content: content as unknown as Json,
          last_updated: new Date().toISOString()
        })
        .eq('section', section);

      if (error) throw error;

      // Update local state
      setWebsiteContent(prev => ({
        ...prev,
        [section]: content
      }));

      return { success: true };
    } catch (error: any) {
      console.error('Error saving content section:', error);
      return { success: false, error: error.message };
    }
  };

  return {
    loading,
    error,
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
    setExternalLinks,
    saveContentSection
  };
}
