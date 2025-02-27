
/**
 * Utility functions to determine package types based on title
 */

export const isPackageType = {
  bosnia: (title: string) => title.includes("Bosnia") || title.includes("البوسنة"),
  istanbul: (title: string) => title.includes("Istanbul") || title.includes("اسطنبول"),
  azerbaijan: (title: string) => title.includes("Azerbaijan") || title.includes("اذربيجان"),
  northernTurkey: (title: string) => title.includes("Northern Turkey") || title.includes("شمال تركيا"),
  georgia: (title: string) => title.includes("Georgia") || title.includes("جورجيا"),
  albania: (title: string) => title.includes("Albania") || title.includes("البانيا"),
  armenia: (title: string) => title.includes("Armenia") || title.includes("ارمينيا"),
  serbia: (title: string) => title.includes("Serbia") || title.includes("صربيا")
};
