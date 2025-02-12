
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car } from "lucide-react";

const Cars = () => {
  const [isEnglish, setIsEnglish] = useState(false);

  const content = {
    en: {
      title: "Car Rentals",
      subtitle: "Explore our wide range of vehicles for rent",
      deals: [
        {
          title: "Car Rental in Morocco & Tunisia",
          description: "Toyota Land Cruiser or similar",
          price: "Starting from $80/day",
          features: "Automatic, 7 Seats, GPS, Local Tour Guide Available",
          image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "Family Van in Germany",
          description: "Mercedes-Benz V-Class or similar",
          price: "Starting from €90/day",
          features: "Automatic, 8 Seats, GPS, WiFi, Child Seats Available",
          image: "/lovable-uploads/b6de10e1-075b-4684-8b81-a59a556e6a5b.png"
        },
        {
          title: "Car Rental in Europe",
          description: "BMW 5 Series or similar",
          price: "Starting from $80/day",
          features: "Automatic, 5 Seats, Full Options",
          image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80"
        }
      ]
    },
    ar: {
      title: "تأجير السيارات",
      subtitle: "اكتشف مجموعتنا الواسعة من السيارات للإيجار",
      deals: [
        {
          title: "تأجير سيارات في المغرب وتونس",
          description: "تويوتا لاندكروزر أو مماثل",
          price: "تبدأ من 300 ريال/يوم",
          features: "أوتوماتيك، 7 مقاعد، GPS، مرشد سياحي محلي متوفر",
          image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "فان عائلي في ألمانيا",
          description: "مرسيدس بنز V-Class أو مماثل",
          price: "تبدأ من 340 ريال/يوم",
          features: "أوتوماتيك، 8 مقاعد، GPS، واي فاي، مقاعد أطفال متوفرة",
          image: "/lovable-uploads/b6de10e1-075b-4684-8b81-a59a556e6a5b.png"
        },
        {
          title: "تأجير سيارات في أوروبا",
          description: "بي إم دبليو الفئة الخامسة أو مماثل",
          price: "تبدأ من 300 ريال/يوم",
          features: "أوتوماتيك، 5 مقاعد، مواصفات كاملة",
          image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar isEnglish={isEnglish} setIsEnglish={setIsEnglish} />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {text.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {text.deals.map((deal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <div className="bg-transparent">
                  <img 
                    src={deal.image} 
                    alt={deal.title}
                    className="w-full h-48 object-contain rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <Car className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="font-tajawal">{deal.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 font-tajawal mb-2">{deal.description}</p>
                  <p className="text-gray-600 font-tajawal mb-4">{deal.features}</p>
                  <p className="text-accent font-tajawal font-bold">{deal.price}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Cars;
