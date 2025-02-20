
import { useContext } from "react";
import { LanguageContext } from "../../App";
import { SpecialRequestCard } from "./SpecialRequestCard";

export const SpecialRequestsGrid = () => {
  const { isEnglish } = useContext(LanguageContext);

  const properties = [
    {
      id: 1,
      title: isEnglish ? "Haven Plaza Hotel" : "فندق هافن بلازا",
      image: "/lovable-uploads/bbd5612e-5a4e-4c01-8058-3a7a812551e3.png",
      rating: 7.2,
      reviews: 1082,
      location: isEnglish ? "North Riyadh" : "شمال الرياض",
      features: ["سبا", "مسبح", "مطعم", "واي فاي"],
      price: 397,
      description: isEnglish 
        ? "Very good value for money with respect to Riyadh"
        : "قيمة جيدة جداً مقابل المال بالنسبة للرياض"
    },
    {
      id: 2,
      title: isEnglish ? "Vittori Palace Hotel and Residences" : "فندق وريزيدنس فيتوري بالاس",
      image: "/lovable-uploads/bbd5612e-5a4e-4c01-8058-3a7a812551e3.png",
      rating: 8.2,
      reviews: 353,
      location: isEnglish ? "North Riyadh" : "شمال الرياض",
      features: ["سبا", "مسبح", "مطعم", "واي فاي"],
      price: 1135,
      description: isEnglish 
        ? "For anyone wants to spend a good moment with his family"
        : "لكل من يريد قضاء وقت جميل مع عائلته"
    },
    // Add more properties here...
  ];

  return (
    <div className="space-y-6">
      {properties.map((property) => (
        <SpecialRequestCard key={property.id} {...property} />
      ))}
    </div>
  );
};
