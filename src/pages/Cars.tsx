import * as React from "react";
import { useContext, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, CalendarIcon } from "lucide-react";
import { LanguageContext } from "../App";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Cars: React.FC = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [pickupDate, setPickupDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();
  const [formData, setFormData] = useState({
    pickupAirport: "",
    returnAirport: "",
    passengers: "",
    name: "",
    mobile: "",
    email: ""
  });
  const [bookings, setBookings] = useState<Array<typeof formData & { pickupDate: Date; returnDate: Date }>>([]);

  const content = {
    en: {
      title: "Car Rentals",
      subtitle: "Explore our wide range of vehicles for rent",
      form: {
        pickupAirport: "Pickup Airport",
        returnAirport: "Return Airport",
        passengers: "Number of Passengers",
        pickupDate: "Pickup Date",
        returnDate: "Return Date",
        name: "Full Name",
        mobile: "Mobile Number",
        email: "Email",
        submit: "Book Now",
        placeholder: {
          pickupAirport: "Select pickup airport",
          returnAirport: "Select return airport",
          passengers: "Enter number of passengers",
          name: "Enter your full name",
          mobile: "Enter your mobile number",
          email: "Enter your email"
        }
      },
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
        },
        {
          title: "Car Rental in Bosnia and Herzegovina",
          description: "Small Cars, 4x4 or Van",
          price: "Starting from 300 SAR/day",
          features: "Various options available, Automatic transmission",
          image: "/lovable-uploads/8203b863-76ce-4ddd-b5d1-cdf0f2ff3f8b.png"
        }
      ]
    },
    ar: {
      title: "تأجير السيارات",
      subtitle: "اكتشف مجموعتنا الواسعة من السيارات للإيجار",
      form: {
        pickupAirport: "مطار الاستلام",
        returnAirport: "مطار التسليم",
        passengers: "عدد الركاب",
        pickupDate: "تاريخ الاستلام",
        returnDate: "تاريخ التسليم",
        name: "الاسم الكامل",
        mobile: "رقم الجوال",
        email: "البريد الإلكتروني",
        submit: "احجز الآن",
        placeholder: {
          pickupAirport: "اختر مطار الاستلام",
          returnAirport: "اختر مطار التسليم",
          passengers: "أدخل عدد الركاب",
          name: "أدخل اسمك الكامل",
          mobile: "أدخل رقم جوالك",
          email: "أدخل بريدك الإلكتروني"
        }
      },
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
        },
        {
          title: "تأجير سيارة في البوسنة والهرسك",
          description: "سيارات صغيرة أو دفع رباعي أو فان",
          price: "ابتداء من 300 ريال/يوم",
          features: "خيارات متنوعة متاحة، ناقل حركة أوتوماتيكي",
          image: "/lovable-uploads/8203b863-76ce-4ddd-b5d1-cdf0f2ff3f8b.png"
        }
      ]
    }
  };

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = content[currentLang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupDate || !returnDate) {
      toast.error(isEnglish ? "Please select dates" : "الرجاء اختيار التواريخ");
      return;
    }
    
    // Add the new booking to the table
    setBookings([...bookings, { ...formData, pickupDate, returnDate }]);
    
    // Show success message
    toast.success(
      isEnglish 
        ? "Booking request sent successfully!" 
        : "تم إرسال طلب الحجز بنجاح!"
    );
  };

  const airports = [
    { value: "cmn", label: isEnglish ? "Casablanca Airport" : "مطار الدار البيضاء" },
    { value: "tun", label: isEnglish ? "Tunis Airport" : "مطار تونس" },
    { value: "cdg", label: isEnglish ? "Paris Charles de Gaulle Airport" : "مطار شارل ديغول باريس" },
    { value: "bcn", label: isEnglish ? "Barcelona Airport" : "مطار برشلونة" },
    { value: "agp", label: isEnglish ? "Malaga Airport" : "مطار ملقا" },
    { value: "mad", label: isEnglish ? "Madrid Airport" : "مطار مدريد" },
    { value: "waw", label: isEnglish ? "Warsaw Airport" : "مطار وارسو" },
    { value: "hrk", label: isEnglish ? "Kharkiv Airport" : "مطار خاركوف" },
    { value: "vie", label: isEnglish ? "Vienna Airport" : "مطار فيينا" },
    { value: "szg", label: isEnglish ? "Salzburg Airport" : "مطار سالزبورغ" },
    { value: "muc", label: isEnglish ? "Munich Airport" : "مطار ميونخ" },
    { value: "fra", label: isEnglish ? "Frankfurt Airport" : "مطار فرانكفورت" },
    { value: "ams", label: isEnglish ? "Amsterdam Airport" : "مطار أمستردام" },
    { value: "prg", label: isEnglish ? "Prague Airport" : "مطار براغ" },
    { value: "gva", label: isEnglish ? "Geneva Airport" : "مطار جنيف" },
    { value: "fco", label: isEnglish ? "Rome Airport" : "مطار روما" },
    { value: "mxp", label: isEnglish ? "Milan Airport" : "مطار ميلانو" },
    { value: "vlc", label: isEnglish ? "Valencia Airport" : "مطار فالنسيا" },
    { value: "bud", label: isEnglish ? "Budapest Airport" : "مطار بودابست" },
    { value: "sjj", label: isEnglish ? "Sarajevo Airport" : "مطار سراييفو" },
    { value: "dxb", label: isEnglish ? "Dubai Airport" : "مطار دبي" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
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

        {/* بطاقات العروض */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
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

        {/* نموذج الحجز */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="font-tajawal text-2xl">
                {isEnglish ? "Car Booking Form" : "نموذج حجز السيارة"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* مكان استلام وتسليم السيارة */}
                  <Select 
                    onValueChange={(value) => setFormData({...formData, pickupAirport: value})}
                  >
                    <SelectTrigger className="font-tajawal">
                      <SelectValue placeholder={text.form.placeholder.pickupAirport} />
                    </SelectTrigger>
                    <SelectContent>
                      {airports.map((airport) => (
                        <SelectItem key={airport.value} value={airport.value}>
                          {airport.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    onValueChange={(value) => setFormData({...formData, returnAirport: value})}
                  >
                    <SelectTrigger className="font-tajawal">
                      <SelectValue placeholder={text.form.placeholder.returnAirport} />
                    </SelectTrigger>
                    <SelectContent>
                      {airports.map((airport) => (
                        <SelectItem key={airport.value} value={airport.value}>
                          {airport.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* تواريخ الاستلام والتسليم */}
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`w-full justify-start text-right font-tajawal ${!pickupDate && "text-muted-foreground"}`}
                      >
                        <CalendarIcon className="ml-2 h-4 w-4" />
                        {pickupDate ? format(pickupDate, "PPP", { locale: !isEnglish ? ar : undefined }) : text.form.pickupDate}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={pickupDate}
                        onSelect={setPickupDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`w-full justify-start text-right font-tajawal ${!returnDate && "text-muted-foreground"}`}
                      >
                        <CalendarIcon className="ml-2 h-4 w-4" />
                        {returnDate ? format(returnDate, "PPP", { locale: !isEnglish ? ar : undefined }) : text.form.returnDate}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={returnDate}
                        onSelect={setReturnDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>

                  {/* عدد الركاب والاسم */}
                  <Input
                    type="number"
                    placeholder={text.form.placeholder.passengers}
                    value={formData.passengers}
                    onChange={(e) => setFormData({...formData, passengers: e.target.value})}
                    className="font-tajawal"
                  />

                  <Input
                    placeholder={text.form.placeholder.name}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="font-tajawal"
                  />

                  {/* رقم الجوال والبريد الإلكتروني */}
                  <Input
                    type="tel"
                    placeholder={text.form.placeholder.mobile}
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    className="font-tajawal"
                    dir="ltr"
                  />

                  <Input
                    type="email"
                    placeholder={text.form.placeholder.email}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="font-tajawal"
                    dir="ltr"
                  />
                </div>

                <Button type="submit" className="w-full font-tajawal text-lg">
                  {text.form.submit}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* جدول الحجوزات */}
        {bookings.length > 0 && (
          <div className="max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="font-tajawal text-2xl">
                  {isEnglish ? "Booking Requests" : "طلبات الحجز"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-tajawal">{text.form.name}</TableHead>
                      <TableHead className="font-tajawal">{text.form.pickupAirport}</TableHead>
                      <TableHead className="font-tajawal">{text.form.returnAirport}</TableHead>
                      <TableHead className="font-tajawal">{text.form.pickupDate}</TableHead>
                      <TableHead className="font-tajawal">{text.form.returnDate}</TableHead>
                      <TableHead className="font-tajawal">{text.form.passengers}</TableHead>
                      <TableHead className="font-tajawal">{text.form.mobile}</TableHead>
                      <TableHead className="font-tajawal">{text.form.email}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-tajawal">{booking.name}</TableCell>
                        <TableCell className="font-tajawal">{booking.pickupAirport}</TableCell>
                        <TableCell className="font-tajawal">{booking.returnAirport}</TableCell>
                        <TableCell className="font-tajawal">
                          {format(booking.pickupDate, "PPP", { locale: !isEnglish ? ar : undefined })}
                        </TableCell>
                        <TableCell className="font-tajawal">
                          {format(booking.returnDate, "PPP", { locale: !isEnglish ? ar : undefined })}
                        </TableCell>
                        <TableCell className="font-tajawal">{booking.passengers}</TableCell>
                        <TableCell className="font-tajawal">{booking.mobile}</TableCell>
                        <TableCell className="font-tajawal">{booking.email}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cars;
