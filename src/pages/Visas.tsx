
import { useContext } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";
import { VisaCard } from "@/components/visa/VisaCard";
import { visaContent } from "@/data/visaContent";
import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const Visas = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  const currentLang = isEnglish ? 'en' : 'ar';
  const text = visaContent[currentLang];

  const handleVisaCardClick = (visaTitle: string) => {
    const visaSlug = visaTitle.toLowerCase().replace(/\s+/g, '-');
    navigate(`/visas/${visaSlug}`);
  };

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    mapboxgl.accessToken = 'YOUR_MAPBOX_PUBLIC_TOKEN'; // User needs to replace this with their token
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      projection: 'globe',
      zoom: 1.5,
      center: [30, 15],
      pitch: 45,
      interactive: false,
    });

    // Add atmosphere and fog effects
    map.current.on('style.load', () => {
      map.current?.setFog({
        color: 'rgb(23, 15, 41)', // Dark purple fog
        'high-color': 'rgb(32, 21, 68)',
        'horizon-blend': 0.3,
        'space-color': 'rgb(11, 11, 25)',
        'star-intensity': 0.6
      });
    });

    // Rotation animation settings
    const secondsPerRevolution = 240;
    let userInteracting = false;
    let spinEnabled = true;

    // Spin globe function
    function spinGlobe() {
      if (!map.current) return;
      
      if (spinEnabled && !userInteracting) {
        const distancePerSecond = 360 / secondsPerRevolution;
        const center = map.current.getCenter();
        center.lng -= distancePerSecond;
        map.current.easeTo({ center, duration: 1000, easing: (n) => n });
      }
    }

    // Start the globe spinning
    spinGlobe();

    // Set up animation loop
    const interval = setInterval(spinGlobe, 1000);

    // Cleanup
    return () => {
      clearInterval(interval);
      map.current?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Map background */}
      <div className="fixed inset-0 z-0">
        <div ref={mapContainer} className="w-full h-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        
        <main className="container mx-auto px-4 pt-16 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl font-tajawal font-bold text-white mb-3">
              {text.title}
            </h1>
            <p className="text-xl text-gray-200 font-tajawal">
              {text.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {text.services.map((service, index) => (
              <VisaCard
                key={index}
                index={index}
                title={service.title}
                description={service.description}
                price={service.price}
                duration={service.duration}
                image={service.image}
                onClick={() => handleVisaCardClick(service.title)}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Visas;
