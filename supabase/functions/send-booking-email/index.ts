
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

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
    const { fullName, email, phone, hotel, price, date, guests, formType = "Booking" } = await req.json();
    console.log("Received booking submission:", { fullName, email, hotel, formType });

    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

    // Send notification email to admin
    const adminEmail = await resend.emails.send({
      from: "Fursan Travel <onboarding@resend.dev>",
      to: Deno.env.get("ADMIN_EMAIL") || "your-admin-email@example.com",
      subject: `New ${formType} Request - ${hotel}`,
      html: `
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
      `
    });

    console.log("Admin notification email sent:", adminEmail);

    // Send confirmation email to customer
    const customerEmail = await resend.emails.send({
      from: "Fursan Travel <onboarding@resend.dev>",
      to: email,
      subject: `Your ${hotel} Booking Request Received`,
      html: `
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
      `
    });

    console.log("Customer confirmation email sent:", customerEmail);

    return new Response(
      JSON.stringify({ message: "Booking emails sent successfully" }),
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
