
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Hotel, Star, Plane, Coffee, Car, Calendar } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { MalaysiaBookingForm } from "@/components/malaysia/MalaysiaBookingForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

const MalaysiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<{ title: string; price: string } | null>(null);

  const packages = [
    {
      title: isEnglish ? "Kuala Lumpur City Break" : "بكج شهر عسل 1",
      description: isEnglish 
        ? "Experience the vibrant city of Kuala Lumpur with our premium package"
        : "استمتع بمدينة كوالالمبور النابضة بالحياة مع باقتنا المميزة",
      features: [
        { icon: <Calendar className="h-4 w-4 text-blue-500" />, text: isEnglish ? "10 Nights & 11 Days" : "10 ليالٍ و11 يومًا", highlight: true },
        { icon: <Plane className="h-4 w-4 text-blue-500" />, text: isEnglish ? "Selangor - Penang - Langkawi - Kuala Lumpur" : "سلانغور - بينانغ - لانكاوي - كوالالمبور", highlight: true },
        { icon: <Hotel className="h-4 w-4 text-purple-500" />, text: isEnglish ? "5-Star Hotels" : "فنادق 5 نجوم", stars: 5 },
        { icon: <Coffee className="h-4 w-4 text-amber-700" />, text: isEnglish ? "Breakfast for Two" : "الإفطار لشخصين" },
        { icon: <Car className="h-4 w-4 text-green-500" />, text: isEnglish ? "Airport Transfers" : "خدمة الاستقبال والتوصيل" },
        { icon: <Plane className="h-4 w-4 text-blue-500" />, text: isEnglish ? "Domestic Flight Tickets" : "تذاكر طيران داخلية" }
      ],
      hotels: [
        "Sunway Resort Hotel",
        "DoubleTree Resort by Hilton Penang",
        "Berjaya Langkawi Resort",
        "Pullman Kuala Lumpur City Centre Hotel & Residences"
      ],
      hotelsAr: [
        "فندق ومنتجع صنواي",
        "فندق دبل تري ريزورت باي هيلتون بينانغ",
        "منتجع برجايا لانكاوي",
        "فندق ومنتجع بولمان كوالالمبور سيتي سنتر"
      ],
      price: isEnglish ? "From $700" : "9,487 ريال",
      image: "/lovable-uploads/8f931583-df4d-445b-bac8-dedf79e663a4.png",
      days: 11
    },
    {
      title: isEnglish ? "Langkawi Paradise" : "باكج شهر عسل 2",
      description: isEnglish 
        ? "Discover the paradise islands of Langkawi with our luxury package"
        : "اكتشف جزر لانكاوي الفردوسية مع باقتنا الفاخرة",
      features: [
        { icon: <Calendar className="h-4 w-4 text-blue-500" />, text: isEnglish ? "10 Nights & 11 Days" : "10 ليالٍ و11 يومًا", highlight: true },
        { icon: <Plane className="h-4 w-4 text-blue-500" />, text: isEnglish ? "Selangor - Penang - Kuala Lumpur" : "سلانغور - بينانغ - كوالالمبور", highlight: true },
        { icon: <Hotel className="h-4 w-4 text-purple-500" />, text: isEnglish ? "5-Star Hotels" : "فنادق 5 نجوم", stars: 5 },
        { icon: <Coffee className="h-4 w-4 text-amber-700" />, text: isEnglish ? "Breakfast for Two" : "الإفطار لشخصين" },
        { icon: <Car className="h-4 w-4 text-green-500" />, text: isEnglish ? "Airport Transfers" : "خدمة الاستقبال والتوصيل" },
        { icon: <Plane className="h-4 w-4 text-blue-500" />, text: isEnglish ? "Domestic Flight Tickets" : "تذاكر طيران داخلية" }
      ],
      hotels: [
        "Sunway Resort Hotel",
        "PARKROYAL Penang Resort",
        "W Kuala Lumpur"
      ],
      hotelsAr: [
        "فندق ومنتجع صنواي",
        "منتجع باركرويال بينانغ",
        "فندق W كوالالمبور"
      ],
      price: isEnglish ? "From $900" : "9,478 ريال",
      image: "/lovable-uploads/2d174590-40b9-49b9-82a7-89d198dfa5f8.png",
      days: 11
    },
    {
      title: isEnglish ? "Penang Heritage" : "باكج VIP",
      description: isEnglish 
        ? "Experience the rich cultural heritage of Penang with our VIP package"
        : "استمتع بالتراث الثقافي الغني لبينانغ مع باقة VIP",
      features: [
        { icon: <Calendar className="h-4 w-4 text-blue-500" />, text: isEnglish ? "12 Nights & 13 Days" : "12 ليالٍ و13 يومًا", highlight: true },
        { icon: <Plane className="h-4 w-4 text-blue-500" />, text: isEnglish ? "Selangor - Singapore - Penang - Kuala Lumpur" : "سلانغور - سنغافورة - بينانغ - كوالالمبور", highlight: true },
        { icon: <Hotel className="h-4 w-4 text-purple-500" />, text: isEnglish ? "5-Star Hotels" : "فنادق 5 نجوم", stars: 5 },
        { icon: <Coffee className="h-4 w-4 text-amber-700" />, text: isEnglish ? "Breakfast for Two" : "الإفطار لشخصين" },
        { icon: <Car className="h-4 w-4 text-green-500" />, text: isEnglish ? "Airport Transfers" : "خدمة الاستقبال والتوصيل" },
        { icon: <Plane className="h-4 w-4 text-blue-500" />, text: isEnglish ? "Domestic & Singapore Flight Tickets" : "تذاكر طيران داخلية و سنغفورا" }
      ],
      hotels: [
        "Sunway Resort Hotel",
        "Ascott Raffles Place Singapore",
        "Shangri-La Golden Sands, Penang",
        "Pullman Kuala Lumpur City Centre Hotel & Residences"
      ],
      hotelsAr: [
        "فندق ومنتجع صنواي",
        "فندق أسكوت رافلز بليس سنغافورة",
        "شانغريلا جولدن ساندس، بينانغ",
        "فندق ومنتجع بولمان كوالالمبور سيتي سنتر"
      ],
      price: isEnglish ? "From $750" : "13,618 ريال",
      image: "/lovable-uploads/47327ce4-6759-423a-beea-7c7fb5347357.png",
      days: 13
    }
  ];

  // Handle booking button click
  const handleBookNow = (pkg: any) => {
    console.log(`Booking ${pkg.title}`);
    
    // Extract numeric price from string
    const priceStr = pkg.price.toString();
    const numericPrice = priceStr.match(/\d+,?\d*/)?.[0]?.replace(',', '') || '';
    
    setSelectedPackage({
      title: pkg.title,
      price: numericPrice
    });
    
    // Scroll to booking form
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ 
      opacity: 1, 
      y: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.5
      }
    })
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src={packages[0].image}
          alt="Malaysia Packages Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {isEnglish ? "Malaysia Packages" : "باقات ماليزيا"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal">
              {isEnglish 
                ? "Discover the diversity of Malaysia" 
                : "اكتشف تنوع ماليزيا"}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative pt-8 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/8f931583-df4d-445b-bac8-dedf79e663a4.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <main className="py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={cardVariants}
                  className="h-full"
                >
                  <Card className="bg-white/90 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={pkg.image} 
                        alt={pkg.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                    <CardHeader className="pb-2">
                      <h3 className="text-xl font-bold font-tajawal flex items-center gap-2">
                        {pkg.title}
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                          ))}
                        </div>
                      </h3>
                      <p className="text-sm text-gray-600 font-tajawal">{pkg.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-3 flex-grow">
                      {pkg.features.map((feature, fIndex) => (
                        <div 
                          key={fIndex} 
                          className={`flex items-center gap-2 ${feature.highlight ? 'font-semibold' : ''}`}
                        >
                          {feature.icon}
                          <span className={`text-sm ${feature.highlight ? (fIndex === 0 ? 'text-red-500 underline' : 'text-blue-500') : 'text-gray-700'} font-tajawal`}>
                            {feature.text}
                            {feature.stars && (
                              <span className="ml-1 flex items-center">
                                {Array.from({ length: feature.stars }).map((_, i) => (
                                  <Star key={i} className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                                ))}
                              </span>
                            )}
                          </span>
                        </div>
                      ))}
                      
                      <div className="mt-3 pt-2 border-t border-gray-200">
                        <p className="text-sm font-bold text-gray-800 font-tajawal mb-2">
                          {isEnglish ? "Package Hotels:" : "فنادق الباقة:"}
                        </p>
                        {(isEnglish ? pkg.hotels : pkg.hotelsAr).map((hotel, hIndex) => (
                          <div key={hIndex} className="flex items-center gap-2 text-sm text-gray-700 font-tajawal mb-1">
                            <Hotel className="h-4 w-4 text-purple-500" />
                            <span>{hotel}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="pt-2 mt-auto border-t border-gray-200">
                      <div className="flex justify-between items-center w-full">
                        <p className="text-lg font-bold text-[#ea384c] font-tajawal">{pkg.price}</p>
                        <Button 
                          onClick={() => handleBookNow(pkg)}
                          className="bg-[#ea384c] hover:bg-[#ea384c]/90 text-white px-4 py-2 rounded-md transition-colors font-tajawal"
                        >
                          {isEnglish ? "Book Now" : "احجز الآن"}
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </main>
          
          <div className="max-w-6xl mx-auto my-16">
            <Separator className="h-1 bg-white/20" />
          </div>
          
          <MalaysiaBookingForm selectedPackage={selectedPackage} />
        </div>
      </div>
    </div>
  );
};

export default MalaysiaPackages;
