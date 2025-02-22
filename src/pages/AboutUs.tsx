
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <img 
            src="/lovable-uploads/6f36f050-2dbc-4852-bbcb-49880bd8556e.png"
            alt="شعار فرسان نجد"
            className="mx-auto mb-8 h-32 w-auto"
          />
        </motion.div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-8 mb-8"
          >
            <h1 className="text-3xl font-tajawal font-bold text-primary mb-6 text-center">
              وكالة فرسان نجد للسفر والسياحة
            </h1>
            
            <div className="space-y-6 text-gray-600 font-tajawal text-lg leading-relaxed text-right">
              <p>
                وكالة فرسان نجد للسفر والسياحة وكالة سعودية رسمية مقرها مدينة الرياض و تأسست عام 2015
              </p>
              
              <p>
                المعنى الحقيقي للريادة والإبداع في مجال السفر والسياحة فليست جودة برامجنا هي الميزة الوحيدة لنا فنحن نتميز بالابتكار والتنوع والشمولية في مجال السفر والسياحة
              </p>
              
              <p>
                لدينا أفضل الأدوات التى تساعدنا على تقديم أفضل الخدمات لعملائنا ونوفر لهم باقة واسعة من خيارات البرامج السياحية لوجهات عديدة ومتميزة في كافة أنحاء العالم ونقدم لهم جميع خدمات السفر والسياحة المتكاملة من تذاكر الطيران و المجموعات السياحية المنظمة والفنادق والسياحة التعليمية و السياحة العلاجية و الكروز والسياحة الداخلية و استخراج التأشيرات ومن خلال شبكة علاقاتنا ووكلائنا الموجودين في أنحاء العالم فإن سفرك سيكون أسهل.
              </p>
            </div>
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-8"
          >
            <h2 className="text-2xl font-tajawal font-bold text-primary mb-8 text-center">
              ما يميزنا
            </h2>
            <p className="text-gray-600 font-tajawal text-lg mb-8 text-center">
              نسعى جاهدين لارضاء عملاؤنا وتقديم ما يجعلهم دوما متميزين
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Feature 1 */}
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-tajawal font-bold text-primary mb-4 text-right">
                  دعم متواصل علي مدار الساعة
                </h3>
                <p className="text-gray-600 font-tajawal text-right">
                  الأهتمام و المتابعة لمساعدتك فى كافة الظروف مع إمكانية تعديل حجوزاتك وتقديم الدعم والنصح الدائم مما يجعل من رحلتك معنا المتعة والراحة
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-tajawal font-bold text-primary mb-4 text-right">
                  السرعة والسهولة
                </h3>
                <p className="text-gray-600 font-tajawal text-right">
                  السرعة و السهولة فى إصدار و إيصال التذاكر الألكترونية من خلال أحدث الأساليب التقينية.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-tajawal font-bold text-primary mb-4 text-right">
                  أسعار تنافسية
                </h3>
                <p className="text-gray-600 font-tajawal text-right">
                  مع جودة برامجنا السياحية وخدماتنا المتنوعة نقدم ايضا باقات مميزة من الاسعار تناسب ميزانية جميع فئات عملاؤنا
                </p>
              </div>

              {/* Feature 4 */}
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-tajawal font-bold text-primary mb-4 text-right">
                  خدمات متميزة
                </h3>
                <p className="text-gray-600 font-tajawal text-right">
                  نوفر لك خدمات متميزة اي كانت وجهتك باسعار ومزايا تنافسية
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AboutUs;
