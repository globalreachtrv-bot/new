import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import ContactForm from "@/components/forms/ContactForm";
import { useContext } from "react";
import { LanguageContext } from "../App";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);

  const content = {
    en: {
      title: "Paris Hotels",
      subtitle: "Get in touch with us for any inquiries or support",
      bookNow: "Book Now",
      parisTitle: "Warwick Paris Hotel - Warwick Paris",
      parisDescription: "Located in the heart of Paris, Warwick Paris is just 90 meters from the Champs-Élysées and 650 meters from the Arc de Triomphe.\n\nDouble room for 2 persons\nBreakfast included\nTax included\nDuration: 7 days\n\nPrice: 3,560 SAR",
      parisTitle2: "Renaissance Paris Arc de Triomphe Hotel",
      parisDescription2: "Contemporary luxury in Paris, offering stunning views of the Arc de Triomphe from stylish rooms.\n\nDeluxe room for 2 persons\nBreakfast included\nTax included\nDuration: 7 days\n\nPrice: 4,250 SAR"
    },
    ar: {
      title: "فنادق باريس",
      subtitle: "تواصل معنا لأي استفسارات أو دعم",
      bookNow: "احجز الآن",
      parisTitle: "فندق وارويك باريس - Warwick Paris",
      parisDescription: "يقع وريك باريس في قلب باريس على بُعد 90 متر فقط من الشانزلزيه و650 متر من قوس النصر\n\n"
      + "غرفه دبل لشخصين\n"
      + "مع الافطار\n"
      + "شامل الضريبه\n"
      + "لمده 7 ايام\n\n"
      + "سعر: 3560 ريال",
      parisTitle2: "فندق رينيسانس باريس قوس النصر",
      parisDescription2: "فخامة معاصرة في باريس، يوفر إطلالات خلابة على قوس النصر من غرف أنيقة\n\n"
      + "غرفة ديلوكس لشخصين\n"
      + "مع الإفطار\n"
      + "شامل الضريبة\n"
      + "لمدة 7 أيام\n\n"
      + "سعر: 4250 ريال"
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="w-full h-[300px] relative overflow-hidden border-4 border-primary/20">
        <img 
          src="/lovable-uploads/73d36c32-da11-47de-aee6-c79f0015578e.png"
          alt="Contact Banner"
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
                <Carousel className="relative h-[300px]">
                  <CarouselContent>
                    <CarouselItem>
                      <motion.div 
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative h-[300px] overflow-hidden border-4 border-primary/20"
                      >
                        <motion.img 
                          src="/lovable-uploads/e5b85a13-4aef-4f86-aa3a-bd5605bd7076.png"
                          alt="Paris"
                          className="w-full h-full object-cover"
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.7 }}
                        />
                      </motion.div>
                    </CarouselItem>
                    <CarouselItem>
                      <motion.div 
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative h-[300px] overflow-hidden border-4 border-primary/20"
                      >
                        <motion.img 
                          src="/lovable-uploads/433507b4-8453-4f5d-8666-854666bec7a0.png"
                          alt="Paris Room"
                          className="w-full h-full object-cover"
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.7 }}
                        />
                      </motion.div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
              </div>
              <div className="md:w-1/2 p-8">
                <div className="space-y-2">
                  <motion.h2 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl font-bold font-tajawal mb-2 text-primary"
                  >
                    {text.parisTitle}
                  </motion.h2>
                  <div className="flex items-center gap-1">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                {!isEnglish ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-600 font-tajawal leading-relaxed"
                  >
                    <p className="mb-4">يقع وريك باريس في قلب باريس على بُعد 90 متر فقط من الشانزلزيه و650 متر من قوس النصر</p>
                    <div className="text-lg text-accent font-medium">
                      <p>غرفه دبل لشخصين</p>
                      <p>مع الافطار</p>
                      <p>شامل الضريبه</p>
                      <p>لمده 7 ايام</p>
                      <p className="mt-4 text-xl font-bold">
                        <span>السعر : </span>
                        <span style={{ color: '#ea384c' }}>3560 ريال</span>
                      </p>
                    </div>
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                    >
                      {text.bookNow}
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-600 font-tajawal"
                  >
                    <p className="whitespace-pre-line mb-4">{text.parisDescription}</p>
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                    >
                      {text.bookNow}
                    </motion.button>
                  </motion.div>
                )}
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
                <Carousel className="relative h-[300px]">
                  <CarouselContent>
                    <CarouselItem>
                      <motion.div 
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative h-[300px] overflow-hidden border-4 border-primary/20"
                      >
                        <motion.img 
                          src="/lovable-uploads/e4ad6768-ca93-4b09-a6e6-7950a0f773b3.png"
                          alt="Renaissance Paris"
                          className="w-full h-full object-cover"
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.7 }}
                        />
                      </motion.div>
                    </CarouselItem>
                    <CarouselItem>
                      <motion.div 
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative h-[300px] overflow-hidden border-4 border-primary/20"
                      >
                        <motion.img 
                          src="/lovable-uploads/80665131-a9c8-45bd-b1cc-fe50d8684398.png"
                          alt="Renaissance Paris Room"
                          className="w-full h-full object-cover"
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.7 }}
                        />
                      </motion.div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
              </div>
              <div className="md:w-1/2 p-8">
                <motion.h2 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-bold font-tajawal mb-4 text-primary"
                >
                  {text.parisTitle2}
                </motion.h2>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                {!isEnglish ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-600 font-tajawal leading-relaxed"
                  >
                    <p className="mb-4">فخامة معاصرة في باريس، يوفر إطلالات خلابة على قوس النصر من غرف أنيقة</p>
                    <div className="text-lg text-accent font-medium">
                      <p>غرفة ديلوكس لشخصين</p>
                      <p>مع الإفطار</p>
                      <p>شامل الضريبة</p>
                      <p>لمدة 7 أيام</p>
                      <p className="mt-4 text-xl font-bold">
                        <span>السعر : </span>
                        <span style={{ color: '#ea384c' }}>4250 ريال</span>
                      </p>
                    </div>
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                    >
                      {text.bookNow}
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-600 font-tajawal"
                  >
                    <p className="whitespace-pre-line mb-4">{text.parisDescription2}</p>
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="mt-6 w-full bg-accent hover:bg-accent/90 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                    >
                      {text.bookNow}
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <ContactForm />
        </div>
      </main>
    </div>
  );
};

export default Contact;
