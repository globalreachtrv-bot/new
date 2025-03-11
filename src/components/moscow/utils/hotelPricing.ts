
/**
 * Utility function to get the price for a hotel based on its title
 */
export const getHotelPrice = (hotelTitle: string, providedPrice?: string): string => {
  // If price is provided directly, use it
  if (providedPrice) {
    return providedPrice;
  }
  
  // Otherwise use the mapping for existing hotels
  switch (hotelTitle) {
    case "Savoy Hotel Moscow":
    case "فندق سافوي":
      return "4386";
    case "Baltschug Kempinski Moscow":
    case "فندق بالتشوغ كيمبينسكي موسكو":
      return "6035";
    case "Continental Hotel Moscow":
    case "فندق كونتيننتال":
      return "5818";
    case "Marriott Royal Aurora Moscow":
    case "فندق ماريوت رويال أورورا موسكو":
      return "8252";
    case "Hyatt Regency Moscow Petrovsky Park":
    case "حياة ريجنسي موسكو بتروفسكي بارك":
      return "7159";
    case "Four Seasons Hotel Moscow":
    case "فندق فور سيزونز موسكو":
      return "12300";
    case "Lotte Hotel Moscow":
    case "فندق لوت موسكو":
      return "8600";
    case "National Hotel Moscow":
    case "فندق ناشيونال موسكو":
      return "5685";
    case "Crowne Plaza Moscow":
    case "كراون بلازا موسكو":
      return "4562";
    case "Novotel Moscow Centre":
    case "نوفوتيل موسكو سنتر":
      return "2562";
    case "Penta Hotel Moscow, Arbat":
    case "فندق بنتا موسكو، أربات":
      return "3210";
    case "Boutique Hotel Arbat":
    case "فندق بوتيك أربات":
      return "3511";
    case "Hotel Prosko Moscow":
    case "فندق بروسكو موسكو":
      return "3264";
    case "Hotel Mercure Arbat Moskva":
    case "فندق ميركيور أربات موسكفا":
      return "4737";
    case "Intermark Residence Hotel & Resort":
    case "فندق ومنتجع إنترمارك ريزيدنس":
      return "6359";
    // Maldives resorts
    case "Hideaway Beach Resort & Spa":
    case "منتجع وسبا هيداوي بيتش":
      return "17300";
    case "Hard Rock Hotel Maldives":
    case "منتجع هارد روك المالديف":
      return "23380";
    case "Velassaru Maldives Resort":
    case "منتجع فيلاسارو المالديف":
      return "19400";
    case "Dusit Thani Maldives Resort":
    case "منتجع دوسيت ثاني المالديف":
      return "16760";
    case "Nooe Maldives Resort":
    case "منتجع Nooe Maldives":
      return "18322";
    case "Joy Island Resort":
    case "منتجع Joy Island":
      return "20000";
    case "Kandima Maldives Resort":
    case "منتجع Kandima Maldives":
      return "20375";
    case "Madifushi Resort":
    case "منتجع Madifushi Resort":
      return "20525";
    default:
      return "3200";
  }
};
