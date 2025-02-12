
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { Hotel, Plane, FileText, Car } from "lucide-react";

const Index = () => {
  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50" />
      
      {/* Content */}
      <div className="relative">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-tajawal font-bold text-white mb-6 animate-fade-up">
              اكتشف العالم معنا
            </h1>
            <p className="text-xl text-gray-100 font-tajawal max-w-2xl mx-auto mb-12 animate-fade-up">
              نقدم لك خدمات سفر متكاملة لتستمتع برحلة لا تُنسى
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-4 bg-white/90">
          <div className="container mx-auto">
            <h2 className="text-3xl font-tajawal font-bold text-primary text-center mb-12">خدماتنا</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <ServiceCard
                title="حجز الفنادق"
                description="اختر من بين آلاف الفنادق حول العالم بأفضل الأسعار"
                icon={<Hotel className="w-6 h-6 text-accent" />}
              />
              <ServiceCard
                title="حجز الطيران"
                description="احجز رحلتك مع أفضل شركات الطيران العالمية"
                icon={<Plane className="w-6 h-6 text-accent" />}
              />
              <ServiceCard
                title="التأشيرات"
                description="نساعدك في الحصول على تأشيرات السفر بسهولة"
                icon={<FileText className="w-6 h-6 text-accent" />}
              />
              <ServiceCard
                title="تأجير السيارات"
                description="استأجر سيارتك المفضلة في أي مكان حول العالم"
                icon={<Car className="w-6 h-6 text-accent" />}
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-4 bg-black/50">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-tajawal font-bold text-white mb-8">تواصل معنا</h2>
            <p className="text-xl text-gray-200 font-tajawal mb-8">
              نحن هنا لمساعدتك في تخطيط رحلتك القادمة
            </p>
            <button className="bg-accent text-white font-tajawal font-medium px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors">
              اتصل بنا
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
