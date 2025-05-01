
export const getAsiaPackagesContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Asia Packages" : "باقات آسيا",
  packages: [
    {
      title: isEnglish ? "Indonesia" : "إندونيسيا",
      price: isEnglish ? "9,915 SAR" : "9,915 ريال",
      description: isEnglish 
        ? "Choose the duration that suits you\nMultiple programs\nResorts and villas\nTransportation included\nDomestic flights\nBreakfast\nTaxes included" 
        : "اختر المدة التي تناسبك\nبرامج متعددة\nمنتجعات وفلل\nيشمل المواصلات\nرحلات داخلية\nإفطار\nيشمل الضرائب",
      image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png",
      link: "/indonesia-packages"
    },
    {
      title: isEnglish ? "Thailand Adventure" : "تايلند",
      price: isEnglish ? "9,500 SAR" : "9,500 ريال",
      description: isEnglish 
        ? "Resorts and Hotels\nFeatured hotels\nTransportation included\nInbound flights\nBreakfast\nTaxes included" 
        : "منتجعات وفنادق\nفنادق مميزة\nيشمل المواصلات\nرحلات داخلية\nإفطار\nيشمل الضرائب",
      image: "/lovable-uploads/e2019119-7b45-4c69-9243-c436f13e1acf.png",
      link: "/thailand-packages"
    },
    {
      title: isEnglish ? "Malaysia Experience" : "ماليزيا",
      price: isEnglish ? "10,580 SAR" : "10,580 ريال",
      description: isEnglish 
        ? "Choose the package that suits you\nMultiple programs\nDistinctive hotels with a view\nTransportation included\nDomestic flights\nBreakfast\nTaxes included" 
        : "اختر الباقة التي تناسبك\nبرامج متعددة\nفنادق مميزة ذات إطلالة\nيشمل المواصلات\nرحلات داخلية\nإفطار\nيشمل الضرائب",
      image: "/lovable-uploads/e52fd395-0a47-46cb-bf81-9c2d1234512c.png",
      link: "/malaysia-packages"
    },
    {
      title: isEnglish ? "Malaysia & Singapore" : "ماليزيا و سنغافورة",
      price: isEnglish ? "14,860 SAR" : "14,860 ريال",
      description: isEnglish 
        ? "13 Days\n5-star hotels\nBreakfast for two\nMeet & Greet\nInternal flights\nAirport transfers" 
        : "13 يوم\nفنادق 5 نجوم\nالإفطار لشخصين\nخدمة الاستقبال والتوصيل\nتذاكر طيران داخلية و سنغفورا",
      image: "/lovable-uploads/a2675445-4871-4ac1-8a2b-67a6fe4a4553.png",
      link: "/malaysia-packages"
    },
    {
      title: isEnglish ? "Singapore Discovery" : "سنغافورة",
      price: isEnglish ? "8,900 SAR" : "8,900 ريال",
      description: isEnglish 
        ? "Daily tours\nMultiple programs\nSpecial hotels\nTransportation included\nBreakfast\nTaxes included" 
        : "جولات يومية\nبرامج متعددة\nفنادق مميزة\nيشمل المواصلات\nإفطار\nيشمل الضرائب",
      image: "/lovable-uploads/54cd758a-9fe8-4d1f-b2ff-11679f61fc83.png",
      link: "/singapore-packages"
    }
  ]
});
