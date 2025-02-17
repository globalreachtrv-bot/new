
import { Navbar } from "@/components/Navbar";
import { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../App";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { CalendarDays, MapPin, Car, Coffee, Hotel } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";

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
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      <Navbar />
      <div className="container mx-auto pt-24 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-tajawal font-bold text-white mb-4">
            {text.title}
          </h1>
          <p className="text-xl text-gray-300">
            {text.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {text.features.map((feature, index) => (
                <Card key={index} className="p-4 bg-white/10 backdrop-blur-lg">
                  <div className="flex items-center gap-2">
                    {index === 0 ? <Car className="w-5 h-5 text-purple-400" /> :
                     index === 1 ? <Hotel className="w-5 h-5 text-purple-400" /> :
                     index === 2 ? <Coffee className="w-5 h-5 text-purple-400" /> :
                     <MapPin className="w-5 h-5 text-purple-400" />}
                    <p className="text-sm text-gray-200">{feature}</p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Hotels */}
            {text.hotels.map((hotel, index) => (
              <Card key={index} className="p-6 bg-white/10 backdrop-blur-lg">
                <div className="flex flex-col gap-4">
                  <div 
                    className="w-full h-48 rounded-lg bg-cover bg-center"
                    style={{ backgroundImage: `url(${hotel.image})` }}
                  />
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-500 p-2 rounded-lg">
                      <Hotel className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{hotel.city}</h3>
                      <h4 className="text-lg text-purple-300 mb-2">{hotel.name}</h4>
                      <p className="text-gray-300">{hotel.description}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="space-y-8">
            {/* Map */}
            <div className="h-[400px] rounded-lg overflow-hidden">
              <div ref={mapContainer} className="w-full h-full" />
            </div>

            {/* Booking Form */}
            <Card className="p-6 bg-white/10 backdrop-blur-lg">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder={text.formLabels.name}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="bg-white/5 border-white/10 text-white"
                />
                <Input
                  type="number"
                  placeholder={text.formLabels.people}
                  value={formData.people}
                  onChange={(e) => setFormData({...formData, people: e.target.value})}
                  required
                  className="bg-white/5 border-white/10 text-white"
                />
                <Input
                  type="date"
                  placeholder={text.formLabels.date}
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                  className="bg-white/5 border-white/10 text-white"
                />
                <Input
                  type="tel"
                  placeholder={text.formLabels.mobile}
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  required
                  className="bg-white/5 border-white/10 text-white"
                />
                <Input
                  type="email"
                  placeholder={text.formLabels.email}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-white/5 border-white/10 text-white"
                />
                <Button type="submit" className="w-full">
                  {text.formLabels.submit}
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* Bookings Table */}
        {bookings.length > 0 && (
          <Card className="p-6 bg-white/10 backdrop-blur-lg mb-12">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-white">{text.formLabels.name}</TableHead>
                  <TableHead className="text-white">{text.formLabels.people}</TableHead>
                  <TableHead className="text-white">{text.formLabels.date}</TableHead>
                  <TableHead className="text-white">{text.formLabels.mobile}</TableHead>
                  <TableHead className="text-white">{text.formLabels.email}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking, index) => (
                  <TableRow key={index}>
                    <TableCell className="text-gray-300">{booking.name}</TableCell>
                    <TableCell className="text-gray-300">{booking.people}</TableCell>
                    <TableCell className="text-gray-300">{booking.date}</TableCell>
                    <TableCell className="text-gray-300">{booking.mobile}</TableCell>
                    <TableCell className="text-gray-300">{booking.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PolandTour;
