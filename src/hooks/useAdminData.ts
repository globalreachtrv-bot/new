
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { MenuItem, HeaderSettings, WebsiteContent, ExternalLink } from '@/types/admin';

export function useAdminData(isEnglish: boolean) {
  const [loading, setLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [headerSettings, setHeaderSettings] = useState<HeaderSettings | null>(null);
  const [newLogo, setNewLogo] = useState<File | null>(null);
  const [newsItems, setNewsItems] = useState<string[]>([]);
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>({});
  const [externalLinks, setExternalLinks] = useState<ExternalLink[]>([]);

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
        contentObj[item.section] = item.content as any;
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

  useEffect(() => {
    // Initial data fetch
    fetchAdminData();

    // Set up real-time subscriptions
    const menuChannel = supabase
      .channel('menu-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'menu_items'
        },
        () => {
          console.log('Menu items changed, refreshing data...');
          fetchAdminData();
        }
      )
      .subscribe();

    const headerChannel = supabase
      .channel('header-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'header_settings'
        },
        () => {
          console.log('Header settings changed, refreshing data...');
          fetchAdminData();
        }
      )
      .subscribe();

    const contentChannel = supabase
      .channel('content-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'website_content'
        },
        () => {
          console.log('Website content changed, refreshing data...');
          fetchAdminData();
        }
      )
      .subscribe();

    const linksChannel = supabase
      .channel('links-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'external_links'
        },
        () => {
          console.log('External links changed, refreshing data...');
          fetchAdminData();
        }
      )
      .subscribe();

    // Cleanup subscriptions
    return () => {
      supabase.removeChannel(menuChannel);
      supabase.removeChannel(headerChannel);
      supabase.removeChannel(contentChannel);
      supabase.removeChannel(linksChannel);
    };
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
    setExternalLinks,
    refreshData: fetchAdminData // Expose refresh function for manual refreshes
  };
}
