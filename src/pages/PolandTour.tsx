
import { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../App";
import { Navbar } from "@/components/Navbar";
import { HotelGrid } from "@/components/hotels/HotelGrid";
import { Card } from "@/components/ui/card";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { toast } from "sonner";
import { HeroSection } from "@/components/poland-tour/HeroSection";
import { FeaturesGrid } from "@/components/poland-tour/FeaturesGrid";
import { BookingForm } from "@/components/poland-tour/BookingForm";
import { BookingsTable } from "@/components/poland-tour/BookingsTable";

const PolandTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [bookings, setBookings] = useState<any[]>([]);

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
          title: "InterContinental Warsaw",
          stars: 5,
          description: "5-star luxury in the heart of Warsaw",
          price: "$200/night",
          images: ["https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"]
        },
        {
          title: "Sheraton Grand Krakow",
          stars: 5,
          description: "Riverside luxury with old town views",
          price: "$180/night",
          images: ["https://images.unsplash.com/photo-1518005020951-eccb494ad742"]
        },
        {
          title: "Aries Hotel & Spa",
          stars: 5,
          description: "Mountain luxury with traditional Highland charm",
          price: "$220/night",
          images: ["https://images.unsplash.com/photo-1496307653780-42ee777d4833"]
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
          title: "إنتركونتيننتال وارسو",
          stars: 5,
          description: "فندق 5 نجوم في قلب وارسو",
          price: "$200/ليلة",
          images: ["https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a"]
        },
        {
          title: "شيراتون جراند كراكوف",
          stars: 5,
          description: "فخامة على ضفاف النهر مع إطلالات على البلدة القديمة",
          price: "$180/ليلة",
          images: ["https://images.unsplash.com/photo-1518005020951-eccb494ad742"]
        },
        {
          title: "آريس هوتل & سبا",
          stars: 5,
          description: "فخامة جبلية مع سحر المرتفعات التقليدي",
          price: "$220/ليلة",
          images: ["https://images.unsplash.com/photo-1496307653780-42ee777d4833"]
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

  const handleSubmit = (formData: any) => {
    setBookings([...bookings, formData]);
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
      
      <div className="relative pt-24 pb-16">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('/lovable-uploads/b001d055-d95e-4649-b73d-373df6069d5d.png')] bg-cover bg-center"></div>
        <div className="relative z-10 container mx-auto px-4">
          <HeroSection title={text.title} description={text.description} />
          <FeaturesGrid features={text.features} />

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-white mb-8 text-center font-tajawal">
                {isEnglish ? "Luxury Accommodations" : "الإقامات الفاخرة"}
              </h2>
              <HotelGrid
                hotels={text.hotels}
                onBookNow={() => toast.success(isEnglish ? "Booking request sent!" : "تم إرسال طلب الحجز!")}
                bookNowText={isEnglish ? "Book Now" : "احجز الآن"}
              />
            </div>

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
                <BookingForm
                  formLabels={text.formLabels}
                  onSubmit={handleSubmit}
                />
              </Card>
            </div>
          </div>

          <BookingsTable
            bookings={bookings}
            formLabels={text.formLabels}
          />
        </div>
      </div>
    </div>
  );
};

export default PolandTour;
