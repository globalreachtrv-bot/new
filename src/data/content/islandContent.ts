
export const getIslandPackagesContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Island Paradise" : "جنة الجزر",
  packages: [
    {
      title: isEnglish ? "Maldives Dream" : "حلم المالديف",
      description: isEnglish ? "5 days\nHoneymoon programs tailored specifically for newlyweds\nResorts and water villas with private pools\nTransportation included\nAll meals included\nTaxes included" : "5 أيام\nبرامج شهر العسل مصممة خصيصاً للعرسان الجدد\nمنتجعات وفلل مائية مع مسابح خاصة\nيشمل المواصلات\nيشمل جميع الوجبات\nيشمل الضرائب",
      price: isEnglish ? "17,300 SAR" : "17,300 ريال",
      image: "/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png",
      link: "/maldives-offer"
    },
    {
      title: isEnglish ? "Bali Serenity" : "سحر بالي",
      description: isEnglish ? "10 days\nResorts and villas with private pools\nTransportation included\nBreakfast included\nTaxes included" : "10 أيام\nمنتجعات وفلل مع مسابح خاصة\nيشمل المواصلات\nيشمل الإفطار\nيشمل الضرائب",
      price: isEnglish ? "5,614 SAR" : "5,614 ريال",
      image: "/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png",
      link: "/bali-magic"
    },
    {
      title: isEnglish ? "Mauritius Archipelago" : "ارخبيل موريشيوس",
      description: isEnglish ? "7 days\nFeatured resorts\nTransportation included\nBreakfast included\nTaxes included" : "7 ايام\nمنتجعات مميزة\nيشمل المواصلات\nيشمل الإفطار\nيشمل الضرائب",
      price: isEnglish ? "5,835 SAR" : "5,835 ريال",
      image: "/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png",
      link: "/mauritius-magic"
    },
    {
      title: isEnglish ? "Seychelles Wonder" : "روعة سيشل",
      description: isEnglish ? "7 Days\nLuxury Honeymoon Resorts\nIncludes Pick-up and Drop-off\nIncludes Breakfast\nIncludes Taxes" : "7 أيام\nمنتجعات فاخرة لشهر العسل\nتشمل خدمة الاستقبال والتوصيل\nتشمل وجبة الإفطار\nشاملة الضرائب",
      price: isEnglish ? "15,000 SAR" : "15,000 ريال",
      image: "/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png",
      link: "/seychelles-magic"
    }
  ]
});
