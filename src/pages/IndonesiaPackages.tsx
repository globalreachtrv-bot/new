
import React, { useContext } from 'react';
import { LanguageContext } from '../App';

const IndonesiaPackages = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center">
        {isEnglish ? "Indonesia Travel Packages" : "باقات السفر إلى إندونيسيا"}
      </h1>
      <p className="text-lg text-center mb-8">
        {isEnglish 
          ? "Discover our exclusive Indonesia travel packages." 
          : "اكتشف باقات السفر الحصرية إلى إندونيسيا."}
      </p>
    </div>
  );
};

export default IndonesiaPackages;
