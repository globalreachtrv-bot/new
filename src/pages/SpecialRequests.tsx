
import React, { useContext } from 'react';
import { LanguageContext } from '../App';

const SpecialRequests = () => {
  const { isEnglish } = useContext(LanguageContext);
  
  return (
    <div className="container mx-auto px-4 py-24">
      <h1 className="text-3xl font-bold mb-8 text-center">
        {isEnglish ? "Special Requests" : "طلبات خاصة"}
      </h1>
      <p className="text-lg text-center mb-8">
        {isEnglish 
          ? "This page is for special travel requests and custom packages." 
          : "هذه الصفحة مخصصة لطلبات السفر الخاصة والباقات المخصصة."}
      </p>
    </div>
  );
};

export default SpecialRequests;
