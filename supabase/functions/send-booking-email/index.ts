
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

    // Prepare email content based on form type
    const emailSubject = `New ${bookingData.formType} Submission`;
    const emailContent = Object.entries(bookingData)
      .map(([key, value]) => `<strong>${key}:</strong> ${value}`)
      .join('<br>');

    // Send email to admin
    const adminInfo = await transporter.sendMail({
      from: Deno.env.get("SMTP_USERNAME"),
      to: Deno.env.get("ADMIN_EMAIL"),
      subject: emailSubject,
      html: `
        <h2>${emailSubject}</h2>
        <div>${emailContent}</div>
        <p><strong>Submission Time:</strong> ${new Date().toLocaleString()}</p>
      `,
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
          <h2>Dear ${bookingData.name || bookingData.fullName || 'Valued Customer'},</h2>
          <p>Thank you for choosing Fursan Travel & Tourism. We have received your ${bookingData.formType.toLowerCase()} request and will process it shortly.</p>
          
          <h3>Request Details:</h3>
          <p>${bookingData.formType === 'Contact Form' 
              ? `<strong>Message:</strong> ${bookingData.message}` 
              : bookingData.hotel || bookingData.packageType || bookingData.visaType 
                ? `<strong>Type:</strong> ${bookingData.hotel || bookingData.packageType || bookingData.visaType}` 
                : ''}
          </p>
          
          <p>Our team will review your request and get back to you soon. If you have any immediate questions, please contact us:</p>
          <ul>
            <li>WhatsApp: +966535199242</li>
            <li>Email: ${Deno.env.get("ADMIN_EMAIL")}</li>
          </ul>
          
          <p>Best regards,<br/>Fursan Travel & Tourism Team</p>
        `,
      });

      console.log("User confirmation email sent successfully:", userInfo);
    }

    // Log the submission to Supabase table if needed
    // This can be added in the future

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
