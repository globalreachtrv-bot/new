
import { Navbar } from "@/components/Navbar";
import { useContext, useEffect, useRef } from "react";
import { LanguageContext } from "../App";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { CalendarDays, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

const PolandTour = () => {
  const { isEnglish } = useContext(LanguageContext);
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  const content = {
    en: {
      title: "Poland Tour - 7 Days",
      description: "Experience the best of Poland",
      days: [
        {
          title: "Days 1-3: Warsaw",
          description: "Explore the historic capital, visit the Old Town, Royal Castle, and POLIN Museum"
        },
        {
          title: "Days 4-5: Krakow",
          description: "Discover the medieval Market Square, Wawel Castle, and Kazimierz district"
        },
        {
          title: "Days 6-7: Zakopane",
          description: "Experience the mountain culture, take a cable car to Gubałówka, and enjoy traditional highlander cuisine"
        }
      ]
    },
    ar: {
      title: "جولة بولندا - 7 أيام",
      description: "استمتع بأفضل ما في بولندا",
      days: [
        {
          title: "الأيام 1-3: وارسو",
          description: "استكشف العاصمة التاريخية، قم بزيارة البلدة القديمة، القلعة الملكية، ومتحف بولين"
        },
        {
          title: "الأيام 4-5: كراكوف",
          description: "اكتشف ساحة السوق القروسطية، قلعة فافل، وحي كازيميرز"
        },
        {
          title: "الأيام 6-7: زاكوباني",
          description: "اختبر الثقافة الجبلية، اركب العربة المعلقة إلى جوبالوفكا، واستمتع بالمأكولات الجبلية التقليدية"
        }
      ]
    }
  };

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize Mapbox map
    mapboxgl.accessToken = "YOUR_MAPBOX_PUBLIC_TOKEN"; // يجب استبدالها بالتوكن الخاص بك
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [20.0, 52.0], // Poland center
      zoom: 6
    });

    // Add markers and route
    map.current.on("load", () => {
      if (!map.current) return;

      // Add markers for cities
      const cities = [
        { name: "Warsaw", coordinates: [21.0122, 52.2297] },
        { name: "Krakow", coordinates: [19.9449, 50.0647] },
        { name: "Zakopane", coordinates: [19.9495, 49.2992] }
      ];

      cities.forEach((city) => {
        new mapboxgl.Marker()
          .setLngLat(city.coordinates)
          .setPopup(new mapboxgl.Popup().setHTML(city.name))
          .addTo(map.current!);
      });

      // Add route line
      map.current.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: cities.map(city => city.coordinates)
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
            {text.days.map((day, index) => (
              <Card key={index} className="p-6 bg-white/10 backdrop-blur-lg">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500 p-2 rounded-lg">
                    <CalendarDays className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{day.title}</h3>
                    <p className="text-gray-300">{day.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="h-[600px] rounded-lg overflow-hidden">
            <div ref={mapContainer} className="w-full h-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolandTour;
