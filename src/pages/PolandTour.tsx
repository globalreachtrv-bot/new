
import { Navbar } from "@/components/Navbar";
import { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../App";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { CalendarDays, MapPin, Car, Coffee, Hotel, Star, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { motion } from "framer-motion";

const PolandTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    people: "",
    date: "",
    mobile: "",
    email: ""
  });

  const content = {
    en: {
      title: "10-Day Poland Package",
      description: "Luxury travel experience including airport transfers and 5-star accommodations",
      features: [
        "Car rental from airport",
        "5-star hotels with luxury breakfast",
        "Daily breakfast included",
        "5-star luxury chalets"
      ],
      hotels: [
        {
          city: "Warsaw",
          name: "InterContinental Warsaw",
          description: "5-star luxury in the heart of Warsaw",
          image: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"
        },
        {
          city: "Krakow",
          name: "Sheraton Grand Krakow",
          description: "Riverside luxury with old town views",
          image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742"
        },
        {
          city: "Zakopane",
          name: "Aries Hotel & Spa",
          description: "Mountain luxury with traditional Highland charm",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
        }
      ],
      formLabels: {
        name: "Full Name",
        people: "Number of People",
        date: "Travel Date",
        mobile: "Mobile Number",
        email: "Email (Optional)",
        submit: "Book Now"
      }
    },
    ar: {
      title: "باقة بولندا - 10 أيام",
      description: "تجربة سفر فاخرة تشمل النقل من وإلى المطار والإقامة في فنادق 5 نجوم",
      features: [
        "سياره ايجار من المطار",
        "فنادق 5 نجوم مع الافطار فاخرة",
        "إفطار يومي مشمول",
        "اكواخ فخمه 5 نجوم"
      ],
      hotels: [
        {
          city: "وارسو",
          name: "إنتركونتيننتال وارسو",
          description: "فندق 5 نجوم في قلب وارسو",
          image: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"
        },
        {
          city: "كراكوف",
          name: "شيراتون جراند كراكوف",
          description: "فخامة على ضفاف النهر مع إطلالات على البلدة القديمة",
          image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742"
        },
        {
          city: "زاكوباني",
          name: "آريس هوتل & سبا",
          description: "فخامة جبلية مع سحر المرتفعات التقليدي",
          image: "https://images.unsplash.com/photo-1496307653780-42ee777d4833"
        }
      ],
      formLabels: {
        name: "الاسم الكامل",
        people: "عدد الأشخاص",
        date: "تاريخ السفر",
        mobile: "رقم الجوال",
        email: "البريد الإلكتروني (اختياري)",
        submit: "احجز الآن"
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookings([...bookings, formData]);
    setFormData({
      name: "",
      people: "",
      date: "",
      mobile: "",
      email: ""
    });
  };

  useEffect(() => {
    if (!mapContainer.current) return;

    mapboxgl.accessToken = "YOUR_MAPBOX_PUBLIC_TOKEN";
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [20.0, 52.0],
      zoom: 6
    });

    const cities: [string, [number, number]][] = [
      ["Warsaw", [21.0122, 52.2297]],
      ["Krakow", [19.9449, 50.0647]],
      ["Zakopane", [19.9495, 49.2992]]
    ];

    map.current.on("load", () => {
      if (!map.current) return;

      cities.forEach(([name, coordinates]) => {
        new mapboxgl.Marker()
          .setLngLat(coordinates)
          .setPopup(new mapboxgl.Popup().setHTML(name))
          .addTo(map.current!);
      });

      map.current.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: cities.map(([_, coords]) => coords)
          }
        }
      });

      map.current.addLayer({
        id: "route",
        type: "line",
        source: "route",
        layout: {
          "line-join": "round",
          "line-cap": "round"
        },
        paint: {
          "line-color": "#8B5CF6",
          "line-width": 4
        }
      });
    });

    return () => {
      map.current?.remove();
    };
  }, []);

  const text = isEnglish ? content.en : content.ar;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      <Navbar />
      
      {/* Hero Section with Improved Design */}
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl font-tajawal font-bold text-white mb-8">
              {text.title}
            </h1>
            <p className="text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-tajawal">
              {text.description}
            </p>
          </motion.div>

          {/* Features Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {text.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex flex-col items-center gap-4 text-center">
                  {index === 0 ? <Car className="w-8 h-8 text-purple-400" /> :
                   index === 1 ? <Hotel className="w-8 h-8 text-purple-400" /> :
                   index === 2 ? <Coffee className="w-8 h-8 text-purple-400" /> :
                   <MapPin className="w-8 h-8 text-purple-400" />}
                  <p className="text-lg text-white font-medium font-tajawal">{feature}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Hotels Section */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
                {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
              </h2>
              {text.hotels.map((hotel, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className="relative">
                      <div 
                        className="h-64 bg-cover bg-center transform hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url(${hotel.image})` }}
                      />
                      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex items-start gap-6">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white mb-2 font-tajawal">{hotel.city}</h3>
                          <h4 className="text-xl text-purple-300 mb-4 font-tajawal">{hotel.name}</h4>
                          <p className="text-gray-300 text-lg leading-relaxed font-tajawal">{hotel.description}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Map and Booking Form Section */}
            <div className="space-y-8 lg:sticky lg:top-24 h-fit">
              <Card className="overflow-hidden border border-white/10 bg-white/5 backdrop-blur-lg">
                <div className="h-[400px] rounded-lg overflow-hidden">
                  <div ref={mapContainer} className="w-full h-full" />
                </div>
              </Card>

              <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-6 text-center font-tajawal">
                  {isEnglish ? "Book Your Trip" : "احجز رحلتك"}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <Input
                    placeholder={text.formLabels.name}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
                  />
                  <Input
                    type="number"
                    placeholder={text.formLabels.people}
                    value={formData.people}
                    onChange={(e) => setFormData({...formData, people: e.target.value})}
                    required
                    className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
                  />
                  <Input
                    type="date"
                    placeholder={text.formLabels.date}
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                    className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
                  />
                  <Input
                    type="tel"
                    placeholder={text.formLabels.mobile}
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    required
                    className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
                  />
                  <Input
                    type="email"
                    placeholder={text.formLabels.email}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="bg-white/5 border-white/10 text-white h-12 text-lg font-tajawal"
                  />
                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-tajawal"
                  >
                    {text.formLabels.submit}
                  </Button>
                </form>
              </Card>
            </div>
          </div>

          {/* Bookings Table */}
          {bookings.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-16"
            >
              <Card className="p-8 bg-white/5 backdrop-blur-lg border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-6 font-tajawal">
                  {isEnglish ? "Current Bookings" : "الحجوزات الحالية"}
                </h3>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-white font-semibold font-tajawal">{text.formLabels.name}</TableHead>
                        <TableHead className="text-white font-semibold font-tajawal">{text.formLabels.people}</TableHead>
                        <TableHead className="text-white font-semibold font-tajawal">{text.formLabels.date}</TableHead>
                        <TableHead className="text-white font-semibold font-tajawal">{text.formLabels.mobile}</TableHead>
                        <TableHead className="text-white font-semibold font-tajawal">{text.formLabels.email}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.map((booking, index) => (
                        <TableRow key={index} className="hover:bg-white/5 transition-colors">
                          <TableCell className="text-gray-300 font-tajawal">{booking.name}</TableCell>
                          <TableCell className="text-gray-300 font-tajawal">{booking.people}</TableCell>
                          <TableCell className="text-gray-300 font-tajawal">{booking.date}</TableCell>
                          <TableCell className="text-gray-300 font-tajawal">{booking.mobile}</TableCell>
                          <TableCell className="text-gray-300 font-tajawal">{booking.email}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PolandTour;
