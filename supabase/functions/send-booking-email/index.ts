
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { fullName, email, phone, hotel, price, date, guests, formType = "Booking", passportPhotoPath, firstName, lastName, nationality, numberOfTravellers, visaType } = await req.json();
    console.log("Received submission:", { email, formType, passportPhotoPath });

    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
    let attachments = [];

    // If this is a visa application with a photo, get the photo from storage
    if (formType === "Visa Application" && passportPhotoPath) {
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      );

      const { data: photoData, error: downloadError } = await supabase.storage
        .from('passport-photos')
        .download(passportPhotoPath);

      if (downloadError) {
        console.error('Error downloading photo:', downloadError);
      } else if (photoData) {
        const arrayBuffer = await photoData.arrayBuffer();
        const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
        
        attachments.push({
          filename: passportPhotoPath.split('/').pop() || 'passport-photo',
          content: base64,
        });
      }
    }

    // Prepare email content based on form type
    let emailSubject, adminEmailContent, customerEmailContent;

    if (formType === "Visa Application") {
      emailSubject = `New Visa Application - ${visaType}`;
      adminEmailContent = `
        <h2>New visa application received:</h2>
        <p><strong>Visa Type:</strong> ${visaType}</p>
        <p><strong>First Name:</strong> ${firstName}</p>
        <p><strong>Last Name:</strong> ${lastName}</p>
        <p><strong>Nationality:</strong> ${nationality}</p>
        <p><strong>Number of Travellers:</strong> ${numberOfTravellers}</p>
        <p><strong>Travel Date:</strong> ${date}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        ${passportPhotoPath ? '<p><strong>Passport Photo:</strong> Attached</p>' : ''}
      `;
      customerEmailContent = `
        <h2>Dear ${firstName} ${lastName},</h2>
        <p>Thank you for choosing Fursan Travel & Tourism. We have received your visa application and our team will process it shortly.</p>
        <h3>Your application details:</h3>
        <p><strong>Visa Type:</strong> ${visaType}</p>
        <p><strong>Travel Date:</strong> ${date}</p>
        <p><strong>Number of Travellers:</strong> ${numberOfTravellers}</p>
        <br/>
        <p>We will contact you within 24 hours to confirm your application and provide further details.</p>
        <p>If you have any urgent inquiries, please don't hesitate to contact us:</p>
        <ul>
          <li>WhatsApp: +966535199242</li>
          <li>Email: ${Deno.env.get("ADMIN_EMAIL")}</li>
        </ul>
        <br/>
        <p>Best regards,<br/>Fursan Travel & Tourism Team</p>
      `;
    } else {
      // Regular booking email content
      emailSubject = `New ${formType} Request - ${hotel}`;
      adminEmailContent = `
        <h2>New booking request received:</h2>
        <p><strong>Form Type:</strong> ${formType}</p>
        <p><strong>Hotel/Resort:</strong> ${hotel}</p>
        <p><strong>Price:</strong> ${price}</p>
        <p><strong>Check-in Date:</strong> ${date}</p>
        <p><strong>Number of Guests:</strong> ${guests}</p>
        <p><strong>Customer Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      `;
      customerEmailContent = `
        <h2>Dear ${fullName},</h2>
        <p>Thank you for choosing Fursan Travel & Tourism. We have received your booking request and our team will process it shortly.</p>
        <h3>Your booking details:</h3>
        <p><strong>Hotel/Resort:</strong> ${hotel}</p>
        <p><strong>Price:</strong> ${price}</p>
        <p><strong>Check-in Date:</strong> ${date}</p>
        <p><strong>Number of Guests:</strong> ${guests}</p>
        <br/>
        <p>We will contact you within 24 hours to confirm your booking and provide further details.</p>
        <p>If you have any urgent inquiries, please don't hesitate to contact us:</p>
        <ul>
          <li>WhatsApp: +966535199242</li>
          <li>Email: ${Deno.env.get("ADMIN_EMAIL")}</li>
        </ul>
        <br/>
        <p>Best regards,<br/>Fursan Travel & Tourism Team</p>
      `;
    }

    // Send notification email to admin
    const adminEmail = await resend.emails.send({
      from: "Fursan Travel <onboarding@resend.dev>",
      to: Deno.env.get("ADMIN_EMAIL") || "your-admin-email@example.com",
      subject: emailSubject,
      html: adminEmailContent,
      attachments: attachments,
    });

    console.log("Admin notification email sent:", adminEmail);

    // Send confirmation email to customer
    const customerEmail = await resend.emails.send({
      from: "Fursan Travel <onboarding@resend.dev>",
      to: email,
      subject: `Your ${formType} Request Received`,
      html: customerEmailContent,
    });

    console.log("Customer confirmation email sent:", customerEmail);

    return new Response(
      JSON.stringify({ message: "Emails sent successfully" }),
      { 
        headers: { 
          ...corsHeaders,
          "Content-Type": "application/json" 
        },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error in send-booking-email function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { 
          ...corsHeaders,
          "Content-Type": "application/json" 
        },
        status: 500,
      }
    );
  }
});
