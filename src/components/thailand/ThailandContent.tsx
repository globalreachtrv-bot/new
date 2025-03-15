import { useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';
import { ThailandContentType } from '@/types/thailand';

export interface ThailandContentType {
  title: string;
  description: string;
  subtitle: string;
  subtitle2: string;
  features: string[];
  additionalFeatures: string[];
  fourStarHotels: {
    title: string;
    stars: number;
    description: string;
    price: string;
    images: string[];
  }[];
  hotels: {
    title: string;
    stars: number;
    description: string;
    price: string;
    images: string[];
  }[];
}

export const useThailandContent = (): ThailandContentType => {
  const { isEnglish } = useContext(LanguageContext);
  
  const content = {
    en: {
      title: "10-Day Thailand Package",
      description: "Experience the tropical paradise, vibrant culture, and stunning beaches of Thailand",
      subtitle: "Package 1: Bangkok - Phuket",
      subtitle2: "Package 2: Phuket - Krabi - Bangkok",
      features: ["Private airport transfers", "Includes domestic flights", "5-star luxury hotels", "Daily breakfast buffet"],
      additionalFeatures: ["Car pickup and drop-off at airport", "5-star luxury hotels", "Daily breakfast buffet", "Prime hotel locations"],
      fourStarHotels: [{
        title: "Villa Tantawan Resort and Spa",
        stars: 4,
        description: "Luxury 3-bedroom villas with private pool, spa tub and free WiFi",
        price: "$150/night",
        images: ["/lovable-uploads/f4031097-bde0-4173-8cfe-3264e3b87449.png"]
      }, {
        title: "Centara Grand Beach Resort and Villas Krabi",
        stars: 4,
        description: "Comfortable resort with beach access and stunning views",
        price: "$175/night",
        images: ["/lovable-uploads/a9654f20-c45a-4420-8c19-3975f3062bde.png"]
      }, {
        title: "AVANI+ Riverside Bangkok Hotel",
        stars: 4,
        description: "Charming hotel with traditional Thai design and modern amenities",
        price: "$145/night",
        images: ["/lovable-uploads/e433c5f1-0557-4a29-8c2b-35271ab1cf1d.png"]
      }],
      hotels: [{
        title: "AVANI Sukhumvit Bangkok Hotel",
        stars: 5,
        description: "Elegant hotel located in the Sukhumvit area, close to shopping spots like Ekkamai Gateway",
        price: "$220/night",
        images: ["/lovable-uploads/13933b64-7d89-4fea-a042-10f543d6a4c0.png"]
      }, {
        title: "Dewa Phuket Resort",
        stars: 5,
        description: "Exquisite beachfront resort with private villas and infinity pools",
        price: "$275/night",
        images: ["/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png"]
      }, {
        title: "DOUBLETREE BY HILTON",
        stars: 5,
        description: "Exclusive hotel with panoramic city views and luxury amenities",
        price: "$295/night",
        images: ["/lovable-uploads/5b38db8b-86a4-4ac0-8280-0883f6093d74.png"]
      }]
    },
    ar: {
      title: "باقة تايلاند - 10 أيام",
      description: "استمتع بالجنة الاستوائية والثقافة النابضة بالحياة والشواطئ الخلابة في تايلاند",
      subtitle: "باكج 1: بانكوك - بوكيت",
      subtitle2: "باكج 2: بوكيت - كرابي - بانكوك",
      features: ["نقل خاص من المطار", "شامل الطيران الداخلي", "فنادق فاخرة 5 نجوم", "بوفيه إفطار يومي"],
      additionalFeatures: ["سياره من المطار استلام وتسليم", "فنادق فاخرة 5 نجوم", "بوفيه إفطار يومي", "موقع مميزه للفنادق"],
      fourStarHotels: [{
        title: "فيلا تانتاوان ريزورت آند سبا",
        stars: 4,
        description: "فيلات فاخرة من 3 غرف نوم مع مسبح خاص وحوض سبا وخدمة الواي فاي المجانية",
        price: "$150/ليلة",
        images: ["/lovable-uploads/f4031097-bde0-4173-8cfe-3264e3b87449.png"]
      }, {
        title: "سنتارا جراند بيتش ريزورت وفيلات كرابي",
        stars: 4,
        description: "منتجع مريح مع إمكانية الوصول إلى الشاطئ وإطلالات رائعة",
        price: "$175/ليلة",
        images: ["/lovable-uploads/a9654f20-c45a-4420-8c19-3975f3062bde.png"]
      }, {
        title: "أفاني+ ريفرسايد بانكوك هوتيل",
        stars: 4,
        description: "فندق ساحر بتصميم تايلاندي تقليدي ومرافق حديثة",
        price: "$145/ليلة",
        images: ["/lovable-uploads/e433c5f1-0557-4a29-8c2b-35271ab1cf1d.png"]
      }],
      hotels: [{
        title: "فندق أفاني سوكومفيت بانكوك",
        stars: 5,
        description: "يقع الفندق في منطقة سوكومفيت وبالقرب من أماكن التسوق مثل بوابة إيكاماي",
        price: "$220/ليلة",
        images: ["/lovable-uploads/13933b64-7d89-4fea-a042-10f543d6a4c0.png"]
      }, {
        title: "منتجع ديوا بوكيت",
        stars: 5,
        description: "منتجع راقٍ على الشاطئ مع فيلات خاصة وحمامات سباحة لا نهائية",
        price: "$275/ليلة",
        images: ["/lovable-uploads/87e0b31b-49b9-46b5-9ec2-febf3be81a98.png"]
      }, {
        title: "دبل تري باي هيلتون",
        stars: 5,
        description: "فندق حصري مع إطلالات بانورامية على المدينة ومرافق فاخرة",
        price: "$295/ليلة",
        images: ["/lovable-uploads/5b38db8b-86a4-4ac0-8280-0883f6093d74.png"]
      }]
    }
  };

  return isEnglish ? content.en : content.ar;
};
