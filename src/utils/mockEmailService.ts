
/**
 * Mock email service for testing form submissions
 * This simulates what would normally happen in a Supabase Edge Function
 */

interface EmailTemplateProps {
  fullName: string;
  packageName: string;
  price: string;
  date: Date;
  checkOutDate?: Date;
  guests: string;
  email: string;
  phone: string;
}

export const generateClientEmailHtml = ({
  fullName,
  packageName,
  price,
  date,
  checkOutDate,
  guests
}: EmailTemplateProps) => {
  const formattedDate = new Date(date).toLocaleDateString();
  const formattedCheckoutDate = checkOutDate ? new Date(checkOutDate).toLocaleDateString() : '';
  
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <img src="https://yourcompany.com/logo.png" alt="Company Logo" style="max-width: 200px;">
      </div>
      
      <h1 style="color: #2C3E50; text-align: center;">Booking Confirmation</h1>
      
      <p style="font-size: 16px; color: #333;">Dear ${fullName},</p>
      
      <p style="font-size: 16px; color: #333;">Thank you for choosing our services! Your booking has been confirmed with the following details:</p>
      
      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p style="margin: 5px 0;"><strong>Package/Hotel:</strong> ${packageName}</p>
        <p style="margin: 5px 0;"><strong>Price:</strong> ${price} SAR</p>
        <p style="margin: 5px 0;"><strong>Check-in Date:</strong> ${formattedDate}</p>
        ${checkOutDate ? `<p style="margin: 5px 0;"><strong>Check-out Date:</strong> ${formattedCheckoutDate}</p>` : ''}
        <p style="margin: 5px 0;"><strong>Number of Guests:</strong> ${guests}</p>
      </div>
      
      <p style="font-size: 16px; color: #333;">If you have any questions or need to make changes to your booking, please contact us at <a href="mailto:info@yourcompany.com" style="color: #3498DB;">info@yourcompany.com</a> or call us at +971 12 345 6789.</p>
      
      <p style="font-size: 16px; color: #333;">We look forward to welcoming you!</p>
      
      <p style="font-size: 16px; color: #333;">Best regards,<br>The Customer Service Team</p>
      
      <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #777;">
        <p>© 2025 Your Company Name. All rights reserved.</p>
      </div>
    </div>
  `;
};

export const generateStaffEmailHtml = ({
  fullName,
  packageName,
  price,
  date,
  checkOutDate,
  guests,
  email,
  phone
}: EmailTemplateProps) => {
  const formattedDate = new Date(date).toLocaleDateString();
  const formattedCheckoutDate = checkOutDate ? new Date(checkOutDate).toLocaleDateString() : '';
  
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
      <h1 style="color: #2C3E50; text-align: center;">New Booking Alert</h1>
      
      <div style="background-color: #f0f7fc; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #3498DB;">
        <h2 style="color: #2C3E50; margin-top: 0;">Customer Information</h2>
        <p style="margin: 5px 0;"><strong>Name:</strong> ${fullName}</p>
        <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
        <p style="margin: 5px 0;"><strong>Phone:</strong> ${phone}</p>
      </div>
      
      <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #2C3E50;">
        <h2 style="color: #2C3E50; margin-top: 0;">Booking Details</h2>
        <p style="margin: 5px 0;"><strong>Package/Hotel:</strong> ${packageName}</p>
        <p style="margin: 5px 0;"><strong>Price:</strong> ${price} SAR</p>
        <p style="margin: 5px 0;"><strong>Check-in Date:</strong> ${formattedDate}</p>
        ${checkOutDate ? `<p style="margin: 5px 0;"><strong>Check-out Date:</strong> ${formattedCheckoutDate}</p>` : ''}
        <p style="margin: 5px 0;"><strong>Number of Guests:</strong> ${guests}</p>
      </div>
      
      <p style="font-size: 16px; color: #333; background-color: #fdf2e9; padding: 10px; border-radius: 5px;">
        <strong>Action Required:</strong> Please follow up with the customer within 24 hours to confirm their booking.
      </p>
      
      <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #777;">
        <p>This is an automated message from the booking system.</p>
      </div>
    </div>
  `;
};

/**
 * Simulates sending an email through a service
 * In production, this would be replaced by actual email sending logic
 */
export const mockSendEmail = async (data: any) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  console.log('Simulated email would be sent with data:', data);
  
  // Simulate email templates that would be sent
  const clientEmailHtml = generateClientEmailHtml({
    fullName: data.fullName,
    packageName: data.packageType || data.hotel || 'Selected Package',
    price: data.price,
    date: data.date,
    checkOutDate: data.checkOut,
    guests: data.guests,
    email: data.email,
    phone: data.phone
  });
  
  const staffEmailHtml = generateStaffEmailHtml({
    fullName: data.fullName,
    packageName: data.packageType || data.hotel || 'Selected Package',
    price: data.price,
    date: data.date,
    checkOutDate: data.checkOut,
    guests: data.guests,
    email: data.email,
    phone: data.phone
  });
  
  // Log the email templates for debugging
  console.log('Client Email Template:', clientEmailHtml.substring(0, 100) + '...');
  console.log('Staff Email Template:', staffEmailHtml.substring(0, 100) + '...');
  
  // Return a success response
  return {
    success: true,
    message: 'Emails would be sent in production'
  };
};
