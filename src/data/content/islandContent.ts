
export const getIslandPackagesContent = (isEnglish: boolean) => ({
  title: isEnglish ? "Island Paradise" : "جنة الجزر",
  packages: [
    {
      title: isEnglish ? "Maldives Dream" : "حلم المالديف",
      description: isEnglish ? "7 days in water villas" : "7 أيام في فلل مائية",
      price: isEnglish ? "9,500 SAR" : "9,500 ريال",
      image: "/lovable-uploads/c32f7916-1d6e-4ce7-bc0c-8970a76a0f2d.png",
      link: "/maldives-offer"
    },
    {
      title: isEnglish ? "Bali Serenity" : "سحر بالي",
      description: isEnglish ? "10 days of pure relaxation" : "10 أيام من الاسترخاء",
      price: isEnglish ? "8,900 SAR" : "8,900 ريال",
      image: "/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png",
      link: "/bali-magic"
    },
    {
      title: isEnglish ? "Mauritius Magic" : "سحر موريشيوس",
      description: isEnglish ? "5 days in paradise" : "5 أيام في الجنة",
      price: isEnglish ? "7,200 SAR" : "7,200 ريال",
      image: "/lovable-uploads/9a3444c2-f6c4-4322-af4c-88f18f9c836d.png",
      link: "/mauritius-magic"
    },
    {
      title: isEnglish ? "Seychelles Wonder" : "روعة السيشل",
      description: isEnglish ? "8 days of luxury" : "8 أيام من الفخامة",
      price: isEnglish ? "10,500 SAR" : "10,500 ريال",
      image: "/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png",
      link: "/seychelles-magic"
    }
  ]
});
