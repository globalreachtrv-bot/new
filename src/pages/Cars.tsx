
import * as React from "react";
import { useContext, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { LanguageContext } from "../App";
import { toast } from "sonner";
import { CarCard } from "@/components/cars/CarCard";
import { CarBookingForm } from "@/components/cars/CarBookingForm";
import { BookingsTable } from "@/components/cars/BookingsTable";
import { carsContent, getAirports } from "@/data/cars/carsContent";

interface Booking {
  name: string;
  pickupAirport: string;
  returnAirport: string;
  pickupDate: Date;
  returnDate: Date;
  passengers: string;
  mobile: string;
  email: string;
}

const Cars: React.FC = () => {
  const { isEnglish } = useContext(LanguageContext);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const content = isEnglish ? carsContent.en : carsContent.ar;
  const airports = getAirports(isEnglish);

  const handleBookingSubmit = (bookingData: Booking) => {
    // Add the new booking to the table
    setBookings([...bookings, bookingData]);
    
    // Show success message
    toast.success(
      isEnglish 
        ? "Booking request sent successfully!" 
        : "تم إرسال طلب الحجز بنجاح!"
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-tajawal font-bold text-primary mb-4">
            {content.title}
          </h1>
          <p className="text-xl text-gray-600 font-tajawal">
            {content.subtitle}
          </p>
        </motion.div>

        {/* بطاقات العروض */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {content.deals.map((deal, index) => (
            <CarCard key={index} deal={deal} index={index} />
          ))}
        </div>

        {/* نموذج الحجز */}
        <CarBookingForm 
          onSubmit={handleBookingSubmit} 
          formTexts={{
            title: isEnglish ? "Car Booking Form" : "نموذج حجز السيارة",
            form: content.form
          }}
          airports={airports}
        />

        {/* جدول الحجوزات */}
        {bookings.length > 0 && (
          <BookingsTable 
            bookings={bookings} 
            tableTexts={{
              title: isEnglish ? "Booking Requests" : "طلبات الحجز",
              form: content.form
            }} 
          />
        )}
      </main>
    </div>
  );
};

export default Cars;
