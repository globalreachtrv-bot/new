
import React, { useContext } from 'react';
import { LanguageContext } from '../App';

const Cars = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center">
        {isEnglish ? "Car Rental Services" : "خدمات تأجير السيارات"}
      </h1>
      <p className="text-lg text-center mb-8">
        {isEnglish 
          ? "Explore our car rental services and options." 
          : "استكشف خدمات وخيارات تأجير السيارات لدينا."}
      </p>
    </div>
  );
};

export default Cars;
