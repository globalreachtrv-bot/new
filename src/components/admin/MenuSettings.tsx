
import { useState, useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Save, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface MenuItem {
  id: string;
  name_en: string;
  name_ar: string;
  link: string;
  order_index: number;
}

export function MenuSettings({ 
  menuItems, 
  setMenuItems,
}: {
  menuItems: MenuItem[];
  setMenuItems: (items: MenuItem[]) => void;
}) {
  const { isEnglish } = useContext(LanguageContext);
  const { toast } = useToast();

  const handleSaveMenu = async () => {
    const { error } = await supabase
      .from('menu_items')
      .upsert(menuItems);

    if (error) {
      toast({
        title: isEnglish ? "Error" : "خطأ",
        description: isEnglish 
          ? "Failed to update menu items"
          : "فشل تحديث عناصر القائمة",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: isEnglish ? "Success" : "تم بنجاح",
      description: isEnglish 
        ? "Menu items updated successfully"
        : "تم تحديث عناصر القائمة بنجاح"
    });
  };

  const addMenuItem = () => {
    const newIndex = menuItems.length > 0 
      ? Math.max(...menuItems.map(item => item.order_index)) + 1 
      : 1;
    
    setMenuItems([...menuItems, {
      id: crypto.randomUUID(),
      name_en: "",
      name_ar: "",
      link: "",
      order_index: newIndex
    }]);
  };

  const updateMenuItem = (id: string, field: keyof MenuItem, value: string | number) => {
    setMenuItems(menuItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const removeMenuItem = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const moveMenuItem = (id: string, direction: 'up' | 'down') => {
    const index = menuItems.findIndex(item => item.id === id);
    if (
      (direction === 'up' && index === 0) || 
      (direction === 'down' && index === menuItems.length - 1)
    ) return;

    const newItems = [...menuItems];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    
    const tempOrder = newItems[index].order_index;
    newItems[index].order_index = newItems[swapIndex].order_index;
    newItems[swapIndex].order_index = tempOrder;
    
    [newItems[index], newItems[swapIndex]] = [newItems[swapIndex], newItems[index]];
    
    setMenuItems(newItems);
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {menuItems.map((item, index) => (
          <div key={item.id} className="space-y-4 p-4 border rounded-lg">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg font-tajawal">
                {isEnglish ? `Menu Item ${index + 1}` : `عنصر القائمة ${index + 1}`}
              </h3>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => moveMenuItem(item.id, 'up')}
                  disabled={index === 0}
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => moveMenuItem(item.id, 'down')}
                  disabled={index === menuItems.length - 1}
                >
                  <ArrowDown className="h-4 w-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => removeMenuItem(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "English Name" : "الاسم بالإنجليزية"}
                </Label>
                <Input
                  value={item.name_en}
                  onChange={(e) => updateMenuItem(item.id, 'name_en', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>
              <div>
                <Label className="font-tajawal">
                  {isEnglish ? "Arabic Name" : "الاسم بالعربية"}
                </Label>
                <Input
                  value={item.name_ar}
                  onChange={(e) => updateMenuItem(item.id, 'name_ar', e.target.value)}
                  className="font-tajawal mt-2"
                />
              </div>
            </div>
            <div>
              <Label className="font-tajawal">
                {isEnglish ? "Link" : "الرابط"}
              </Label>
              <Input
                value={item.link}
                onChange={(e) => updateMenuItem(item.id, 'link', e.target.value)}
                className="font-tajawal mt-2"
                placeholder="/example"
              />
            </div>
          </div>
        ))}
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={addMenuItem}
            className="font-tajawal"
          >
            <Plus className="w-4 h-4 ml-2" />
            {isEnglish ? "Add Menu Item" : "إضافة عنصر قائمة"}
          </Button>
          <Button 
            onClick={handleSaveMenu}
            className="font-tajawal"
          >
            <Save className="w-4 h-4 ml-2" />
            {isEnglish ? "Save Menu" : "حفظ القائمة"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
