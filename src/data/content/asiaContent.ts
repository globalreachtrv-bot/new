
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
      price: isEnglish ? "From 7,216 SAR" : "ابتداء من 7,216 ريال",
      description: isEnglish 
        ? "10 days, 9 nights\nAirport pickup and drop-off\nLuxury hotels\nInternal flights\nBreakfast for two\nMultiple packages to choose from\nTaxes included" 
        : "10 أيام، 9 ليالي\nشامل استقبال وتوديع\nفنادق فاخرة\nرحلات داخلية\nإفطار لشخصين\nباقات متعددة للاختيار\nشامل الضرائب",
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
