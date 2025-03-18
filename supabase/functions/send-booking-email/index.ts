
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'
import nodemailer from "npm:nodemailer";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    let bookingData;
    let attachments = [];

    // Check if the request has a content type of multipart/form-data
    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const bookingDataStr = formData.get('bookingData');
      if (bookingDataStr) {
        bookingData = JSON.parse(bookingDataStr as string);
      } else {
        throw new Error('Missing bookingData in form');
      }

      // Handle file attachments if present
      for (const [key, value] of formData.entries()) {
        if (key.startsWith('file') && value instanceof File) {
          attachments.push({
            filename: value.name,
            content: await value.arrayBuffer(),
            contentType: value.type,
          });
        }
      }
    } else {
      // Handle regular JSON request
      bookingData = await req.json();
    }

    console.log("Processing booking data:", bookingData);

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: Deno.env.get("SMTP_HOSTNAME"),
      port: Number(Deno.env.get("SMTP_PORT")),
      secure: true,
      auth: {
        user: Deno.env.get("SMTP_USERNAME"),
        pass: Deno.env.get("SMTP_PASSWORD"),
      },
    });

    // Get customer name from various possible fields
    const customerName = bookingData.name || bookingData.fullName || 'Valued Customer';
    const formType = bookingData.formType || 'Booking';
    const bookingDetails = getBookingDetails(bookingData);
    
    // Prepare admin email content 
    const adminEmailSubject = `New ${formType} Submission: ${customerName}`;
    const adminEmailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 5px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="https://fursantravelsa.com/wp-content/uploads/2021/10/fursan-2-1-2.png" alt="Fursan Travel Logo" style="max-width: 150px;">
          <h2 style="color: #333; margin-top: 10px;">${adminEmailSubject}</h2>
        </div>
        
        <div style="background-color: #f7f7f7; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
          <h3 style="color: #333; margin-top: 0;">Customer Information:</h3>
          <p style="margin: 5px 0;"><strong>Name:</strong> ${customerName}</p>
          <p style="margin: 5px 0;"><strong>Email:</strong> ${bookingData.email || 'Not provided'}</p>
          <p style="margin: 5px 0;"><strong>Phone:</strong> ${bookingData.phone || 'Not provided'}</p>
          ${bookingData.guests ? `<p style="margin: 5px 0;"><strong>Number of Guests:</strong> ${bookingData.guests}</p>` : ''}
          ${bookingData.notes ? `<p style="margin: 5px 0;"><strong>Notes:</strong> ${bookingData.notes}</p>` : ''}
        </div>
        
        <div style="background-color: #f7f7f7; padding: 15px; border-radius: 5px;">
          <h3 style="color: #333; margin-top: 0;">Booking Details:</h3>
          ${bookingDetails}
        </div>
        
        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; color: #777; font-size: 12px;">
          <p>Form submitted on: ${new Date().toLocaleString()}</p>
        </div>
      </div>
    `;

    // Send email to admin
    const adminInfo = await transporter.sendMail({
      from: Deno.env.get("SMTP_USERNAME"),
      to: Deno.env.get("ADMIN_EMAIL"),
      subject: adminEmailSubject,
      html: adminEmailContent,
      attachments: attachments,
    });

    console.log("Admin notification email sent successfully:", adminInfo);

    // If user provided their email, send them a confirmation
    if (bookingData.email) {
      const userSubject = bookingData.formType === 'Contact Form' 
        ? `Thank you for contacting Fursan Travel & Tourism` 
        : `Confirmation: Your ${bookingData.formType} Request Received`;

      const userInfo = await transporter.sendMail({
        from: Deno.env.get("SMTP_USERNAME"),
        to: bookingData.email,
        subject: userSubject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 5px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <img src="https://fursantravelsa.com/wp-content/uploads/2021/10/fursan-2-1-2.png" alt="Fursan Travel Logo" style="max-width: 150px;">
              <h2 style="color: #333; margin-top: 10px;">Thank You for Your ${formType}</h2>
            </div>
            
            <div style="margin-bottom: 20px;">
              <p>Dear ${customerName},</p>
              <p>Thank you for choosing Fursan Travel & Tourism. We have received your ${formType.toLowerCase()} request and will process it shortly.</p>
            </div>
            
            <div style="background-color: #f7f7f7; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
              <h3 style="color: #333; margin-top: 0;">Your Request Details:</h3>
              ${bookingDetails}
            </div>
            
            <div style="margin-bottom: 20px;">
              <p>Our team will review your request and get back to you soon. If you have any immediate questions, please contact us:</p>
              <ul style="padding-left: 20px;">
                <li>WhatsApp: +966535199242</li>
                <li>Email: ${Deno.env.get("ADMIN_EMAIL")}</li>
              </ul>
            </div>
            
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
              <p style="font-weight: bold;">Best regards,<br/>Fursan Travel & Tourism Team</p>
            </div>
          </div>
        `,
      });

      console.log("User confirmation email sent successfully:", userInfo);
    }

    return new Response(
      JSON.stringify({ message: "Form submitted successfully" }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );

  } catch (error) {
    console.error("Error processing form submission:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});

// Helper function to format booking details from various form types
function getBookingDetails(bookingData) {
  let details = '';
  
  // Package or hotel booking details
  if (bookingData.packageType || bookingData.hotel || bookingData.resort) {
    const packageName = bookingData.packageType || bookingData.hotel || bookingData.resort || 'Not specified';
    details += `<p style="margin: 5px 0;"><strong>Package/Hotel:</strong> ${packageName}</p>`;
  }
  
  // Price if available
  if (bookingData.price) {
    details += `<p style="margin: 5px 0;"><strong>Price:</strong> ${bookingData.price} SAR</p>`;
  }
  
  // Dates
  if (bookingData.date) {
    const date = new Date(bookingData.date);
    details += `<p style="margin: 5px 0;"><strong>Check-in Date:</strong> ${date.toLocaleDateString()}</p>`;
  }
  if (bookingData.checkOut) {
    const checkOutDate = new Date(bookingData.checkOut);
    details += `<p style="margin: 5px 0;"><strong>Check-out Date:</strong> ${checkOutDate.toLocaleDateString()}</p>`;
  }
  if (bookingData.travelDate) {
    details += `<p style="margin: 5px 0;"><strong>Travel Date:</strong> ${bookingData.travelDate}</p>`;
  }
  
  // Visa-specific information
  if (bookingData.visaType) {
    details += `<p style="margin: 5px 0;"><strong>Visa Type:</strong> ${bookingData.visaType}</p>`;
  }
  if (bookingData.nationality) {
    details += `<p style="margin: 5px 0;"><strong>Nationality:</strong> ${bookingData.nationality}</p>`;
  }
  if (bookingData.numberOfTravellers) {
    details += `<p style="margin: 5px 0;"><strong>Number of Travelers:</strong> ${bookingData.numberOfTravellers}</p>`;
  }
  
  // Cruise-specific information
  if (bookingData.cabinType) {
    details += `<p style="margin: 5px 0;"><strong>Cabin Type:</strong> ${bookingData.cabinType}</p>`;
  }
  if (bookingData.numPersons) {
    details += `<p style="margin: 5px 0;"><strong>Number of Persons:</strong> ${bookingData.numPersons}</p>`;
  }
  
  // Contact form message
  if (bookingData.message) {
    details += `<p style="margin: 5px 0;"><strong>Message:</strong> ${bookingData.message}</p>`;
  }
  
  return details || '<p>No specific details provided</p>';
}
