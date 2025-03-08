
import React, { useContext } from 'react';
import { LanguageContext } from '../App';

const Visas = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center">
        {isEnglish ? "Visa Services" : "خدمات التأشيرات"}
      </h1>
      <p className="text-lg text-center mb-8">
        {isEnglish 
          ? "We offer visa services for many destinations." 
          : "نقدم خدمات التأشيرات للعديد من الوجهات."}
      </p>
    </div>
  );
};

export default Visas;
