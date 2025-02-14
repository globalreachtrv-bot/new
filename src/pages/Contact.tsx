import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { useContext } from "react";
import { LanguageContext } from "../App";
import { Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Cairo Nights",
      subtitle: "Experience luxury living in the heart of Cairo with stunning Nile views.",
      formTitle: "Send us a message",
      nameLabel: "Your Name",
      emailLabel: "Your Email",
      messageLabel: "Your Message",
      sendButton: "Send Message",
      bookNow: "Book Now",
      hotels: [
        {
          title: "Conrad Cairo Hotel",
          stars: 5,
          description: "Experience luxury living at Conrad Cairo. Located in the heart of the city with stunning Nile views.",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "Sofitel El Gezirah",
          stars: 5,
          description: "Luxury hotel on the banks of the Nile, offering exceptional views and world-class service.",
          images: [
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          ]
        }
      ]
    },
    ar: {
      title: "ليالي القاهرة",
      subtitle: "استمتع بإقامة فاخرة في قلب القاهرة مع إطلالات خلابة على النيل.",
      formTitle: "أرسل لنا رسالة",
      nameLabel: "اسمك",
      emailLabel: "بريدك الإلكتروني",
      messageLabel: "رسالتك",
      sendButton: "أرسل الرسالة",
      bookNow: "احجز الآن",
      hotels: [
        {
          title: "فندق كونراد القاهرة",
          stars: 5,
          description: "استمتع بالإقامة الفاخرة في كونراد القاهرة. يقع في قلب المدينة مع إطلالات خلابة على النيل.",
          images: [
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png",
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png"
          ]
        },
        {
          title: "سوفيتيل الجزيرة",
          stars: 5,
          description: "فندق فاخر على ضفاف النيل، يوفر إطلالات استثنائية وخدمة عالمية المستوى.",
          images: [
            "/lovable-uploads/e9ecebbb-e96b-4d9c-a494-b5cf104045c7.png",
            "/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          ]
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleBookNow = () => {
    // Scroll to contact form instead of navigating
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden">
        <img 
          src="/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png"
          alt="Contact Us Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white font-tajawal mb-4">
              {text.title}
            </h1>
          </motion.div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12 -mt-20 relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl text-gray-600 font-tajawal text-center mb-8"
        >
          {text.subtitle}
        </motion.p>

        {/* Hotels Cards */}
        <div className="max-w-4xl mx-auto mb-12 space-y-8">
          {/* First Hotel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={content[currentLang].hotels[0].images[0]}
                  alt={content[currentLang].hotels[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-tajawal mb-2 text-primary">
                    {content[currentLang].hotels[0].title}
                  </h2>
                  <div className="flex items-center gap-1">
                    {[...Array(content[currentLang].hotels[0].stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 font-tajawal mt-4">
                    {content[currentLang].hotels[0].description}
                  </p>
                  <motion.button
                    onClick={handleBookNow}
                    className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                  >
                    {text.bookNow}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Second Hotel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={content[currentLang].hotels[1].images[0]}
                  alt={content[currentLang].hotels[1].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-tajawal mb-2 text-primary">
                    {content[currentLang].hotels[1].title}
                  </h2>
                  <div className="flex items-center gap-1">
                    {[...Array(content[currentLang].hotels[1].stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 font-tajawal mt-4">
                    {content[currentLang].hotels[1].description}
                  </p>
                  <motion.button
                    onClick={handleBookNow}
                    className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                  >
                    {text.bookNow}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact Form */}
        <div id="contact-form" className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold font-tajawal text-center mb-8">{text.formTitle}</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-gray-700 text-sm font-bold font-tajawal mb-2">{text.nameLabel}</label>
              <Input type="text" id="name" placeholder={text.nameLabel} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold font-tajawal mb-2">{text.emailLabel}</label>
              <Input type="email" id="email" placeholder={text.emailLabel} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 text-sm font-bold font-tajawal mb-2">{text.messageLabel}</label>
              <Textarea id="message" placeholder={text.messageLabel} rows={5} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
            </div>
            <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
              {text.sendButton}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
