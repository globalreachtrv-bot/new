
export const getAsiaPackagesContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Asia Packages" : "باقات آسيا",
  packages: [
    {
      title: isEnglish ? "Indonesia Paradise" : "إندونيسيا",
      price: isEnglish ? "12,000 SAR" : "12,000 ريال",
      description: isEnglish 
        ? "11 Nights and 12 Days in Jakarta - Bali - Punchak with internal flights included" 
        : `11 ليلة و12 يومًا في <span class="text-[#ea384c] font-bold">جاكرتا - بالي - بونشاك</span> شامل الطيران الداخلي`,
      image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png",
      link: "/indonesia-packages"
    },
    {
      title: isEnglish ? "Thailand Adventure" : "تايلند",
      price: isEnglish ? "9,500 SAR" : "9,500 ريال",
      description: isEnglish ? "10 days in the land of smiles with luxury resort and tours" : "10 أيام في أرض الابتسامات مع منتجع فاخر وجولات",
      image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png",
      link: "/thailand-packages"
    },
    {
      title: isEnglish ? "Malaysia Experience" : "ماليزيا",
      price: isEnglish ? "10,580 SAR" : "10,580 ريال",
      description: isEnglish ? "11 days in the jewel of Asia with luxury stays and attractions" : "11 أيام في جوهرة آسيا مع إقامة فاخرة ومعالم سياحية",
      image: "/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png",
      link: "/malaysia-packages"
    },
    {
      title: isEnglish ? "Singapore Discovery" : "سنغافورة",
      price: isEnglish ? "8,900 SAR" : "8,900 ريال",
      description: isEnglish ? "6 days exploring the modern city-state with luxury accommodations" : "6 أيام في استكشاف المدينة العصرية مع إقامة فاخرة",
      image: "/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png",
      link: "/singapore-packages"
    }
  ]
});
