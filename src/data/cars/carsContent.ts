
export const carsContent = {
  en: {
    title: "Car Rentals",
    subtitle: "Explore our wide range of vehicles for rent",
    bookingFormTitle: "Car Booking Form",
    bookingsTableTitle: "Booking Requests",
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
    bookingFormTitle: "نموذج حجز السيارة",
    bookingsTableTitle: "طلبات الحجز",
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

export const getAirports = (isEnglish: boolean) => [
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
