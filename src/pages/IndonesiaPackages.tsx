
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { IndonesiaBookingForm } from "@/components/indonesia/booking-form/IndonesiaBookingForm";
import { PageBackground } from "@/components/thailand/PageBackground";
import { PackageGrid } from "@/components/home/PackageGrid";
import { FooterSection } from "@/components/home/FooterSection";
import { Palmtree, Plane, Hotel, Utensils } from "lucide-react";

const IndonesiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [selectedPackage, setSelectedPackage] = useState<{title: string, price: string} | null>(null);

  const packages = [
    {
      title: isEnglish ? "Premium Package" : "باكج بريميوم",
      description: isEnglish 
        ? "11 Nights and 12 Days\nJakarta - Bali - Punchak\nInternal Flights Included\nLuxury Resort\nPrivate Tours & Activities\nAll Transfers Included" 
        : `11 ليلة و12 يومًا\nفي جاكرتا - بالي - بونشاك\nشامل الطيران الداخلي\nمنتجع فاخر\nجولات ونشاطات خاصة\nجميع التنقلات مشمولة`,
      price: isEnglish ? "From $1,200" : "ابتداء من 9,915 ريال",
      image: "/lovable-uploads/74515925-0966-4196-9d4f-5fd74da5738a.png",
      packageTypeEn: "Jakarta - Bali - Punchak (Internal Flights Included)",
      packageTypeAr: "جاكرتا - بالي - بونشاك (شامل الطيران الداخلي)",
      priceValue: "9915"
    },
    {
      title: isEnglish ? "Nature Experience" : "تجربة الطبيعة",
      description: isEnglish 
        ? "10 Days\nPunchak - Bandung - Jakarta\nExperience the stunning natural beauty\nUnforgettable journey\nComfort and enjoyment in one" 
        : `10 ليالي 11 يوم في بونشاك - باندونغ - جاكرتا\nاستمتع بجمال الطبيعة الخلابة\nرحلة لا تُنسى\nتمنحك الراحة والمتعة في آن واحد`,
      price: isEnglish ? "From $950" : "ابتداء من 5,950 ريال",
      image: "/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png",
      packageTypeEn: "Punchak - Bandung - Jakarta",
      packageTypeAr: "بونشاك - باندونغ - جاكرتا",
      priceValue: "5950"
    },
    {
      title: isEnglish ? "Bali Island Paradise" : "جنة جزيرة بالي",
      description: isEnglish 
        ? "8 Nights and 9 Days\nExclusive to Bali Island\nLuxury Beach Resort\nPrivate Guided Tours\nCultural Experiences\nWater Activities" 
        : `8 ليالي و9 أيام\nحصريًا في جزيرة بالي\nمنتجع فاخر على الشاطئ\nجولات مع مرشد خاص\nتجارب ثقافية\nأنشطة مائية`,
      price: isEnglish ? "From $890" : "ابتداء من 4,950 ريال",
      image: "/lovable-uploads/20fd4743-c7f5-4d76-a2df-d626d5567f7b.png",
      packageTypeEn: "Bali Island Exclusive",
      packageTypeAr: "حصريًا جزيرة بالي",
      priceValue: "4950"
    },
    {
      title: isEnglish ? "Adventure Package" : "باقة المغامرة",
      description: isEnglish 
        ? "7 Nights and 8 Days\nJava - Lombok\nHiking & Trekking\nVolcano Tours\nWildlife Exploration\nAuthentic Local Experiences" 
        : `7 ليالي و8 أيام\nجافا - لومبوك\nالمشي لمسافات طويلة والتنزه\nجولات البراكين\nاستكشاف الحياة البرية\nتجارب محلية أصيلة`,
      price: isEnglish ? "From $850" : "ابتداء من 4,650 ريال",
      image: "/lovable-uploads/616930b4-8c8f-4d4c-a5ba-83962c657cae.png",
      packageTypeEn: "Java - Lombok Adventure",
      packageTypeAr: "مغامرة جافا - لومبوك",
      priceValue: "4650"
    }
  ];

  const handlePackageSelect = (packageData: any) => {
    setSelectedPackage({
      title: isEnglish ? packageData.packageTypeEn : packageData.packageTypeAr,
      price: packageData.priceValue
    });
    
    const bookingSection = document.getElementById('booking-section');
    if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageBackground backgroundImage="/lovable-uploads/27e06fe7-ae67-4c17-9b9a-3eb677955255.png">
      <Navbar />
      
      <div className="pt-24 pb-12">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-6">
              {isEnglish ? "Indonesia Packages" : "باقات إندونيسيا"}
            </h1>
            <p className="text-xl text-white/90 font-tajawal max-w-2xl mx-auto">
              {isEnglish 
                ? "Discover the magic and beauty of Indonesia with our carefully curated packages" 
                : "اكتشف سحر وجمال إندونيسيا مع باقاتنا المختارة بعناية"}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <FeatureCard 
              icon={<Palmtree className="w-10 h-10 text-[#33C3F0]" />}
              title={isEnglish ? "Tropical Paradise" : "جنة استوائية"}
              description={isEnglish ? "Experience pristine beaches and lush tropical forests" : "استمتع بالشواطئ النقية والغابات الاستوائية"}
            />
            <FeatureCard 
              icon={<Plane className="w-10 h-10 text-[#33C3F0]" />}
              title={isEnglish ? "Internal Flights" : "رحلات داخلية"}
              description={isEnglish ? "Seamless travel between the beautiful islands" : "سفر سلس بين الجزر الجميلة"}
            />
            <FeatureCard 
              icon={<Hotel className="w-10 h-10 text-[#33C3F0]" />}
              title={isEnglish ? "Luxury Stays" : "إقامات فاخرة"}
              description={isEnglish ? "Hand-picked accommodations for your comfort" : "أماكن إقامة مختارة بعناية لراحتك"}
            />
            <FeatureCard 
              icon={<Utensils className="w-10 h-10 text-[#33C3F0]" />}
              title={isEnglish ? "Culinary Delights" : "متع الطهي"}
              description={isEnglish ? "Taste the authentic Indonesian cuisine" : "تذوق المأكولات الإندونيسية الأصيلة"}
            />
          </div>
          
          <PackageGrid
            title={isEnglish ? "Choose Your Adventure" : "اختر مغامرتك"}
            packages={packages}
            buttonText={isEnglish ? "Book Now" : "احجز الآن"}
            className="pt-0"
            onPackageClick={handlePackageSelect}
            showCornerLabels={true}
          />
          
          <div id="booking-section" className="max-w-4xl mx-auto mt-20 px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-white font-tajawal mb-6 text-center">
                {isEnglish ? "Book Your Indonesia Package" : "احجز باقة إندونيسيا"}
              </h2>
              <div className="bg-white/5 backdrop-blur-md p-6 md:p-8 rounded-xl border border-white/20">
                <IndonesiaBookingForm selectedPackage={selectedPackage} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      <FooterSection />
    </PageBackground>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="mb-2">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-white font-tajawal">
          {title}
        </h3>
        <p className="text-white/80 font-tajawal">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default IndonesiaPackages;
