
import React, { useContext } from 'react';
import { LanguageContext } from '../App';

const Contact = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center">
        {isEnglish ? "Contact Us" : "اتصل بنا"}
      </h1>
      <p className="text-lg text-center mb-8">
        {isEnglish 
          ? "Get in touch with our team for any inquiries." 
          : "تواصل مع فريقنا لأي استفسارات."}
      </p>
    </div>
  );
};

export default Contact;
