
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
    const formData = await req.formData();
    const bookingData = JSON.parse(formData.get('bookingData') as string);
    const attachments = [];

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

    // Create a transporter using Gmail SMTP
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

    // Send email with attachments
    const info = await transporter.sendMail({
      from: Deno.env.get("SMTP_USERNAME"),
      to: Deno.env.get("ADMIN_EMAIL"),
      subject: emailSubject,
      html: `
        <h2>${emailSubject}</h2>
        <div>${emailContent}</div>
      `,
      attachments: attachments,
    });

    console.log("Email sent successfully:", info);

    // If user provided their email, send them a confirmation
    if (bookingData.email) {
      const confirmationInfo = await transporter.sendMail({
        from: Deno.env.get("SMTP_USERNAME"),
        to: bookingData.email,
        subject: `Confirmation: ${bookingData.formType} Received`,
        html: `
          <h2>Thank you for your submission!</h2>
          <p>We have received your ${bookingData.formType} and will get back to you shortly.</p>
          <p>Best regards,<br>Your Travel Team</p>
        `,
      });
      console.log("Confirmation email sent:", confirmationInfo);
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
