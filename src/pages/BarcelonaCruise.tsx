
import React, { useContext } from 'react';
import { LanguageContext } from '../App';

const BarcelonaCruise = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center">
        {isEnglish ? "Barcelona Cruise Packages" : "باقات كروز برشلونة"}
      </h1>
      <p className="text-lg text-center mb-8">
        {isEnglish 
          ? "Explore our Barcelona cruise packages and offers." 
          : "استكشف باقات وعروض كروز برشلونة."}
      </p>
    </div>
  );
};

export default BarcelonaCruise;
