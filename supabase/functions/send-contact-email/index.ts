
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
    const { name, email, phone, message, formType } = await req.json();
    console.log("Received form submission:", { name, email, phone, formType });

    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

    // Send notification email to admin
    const adminEmail = await resend.emails.send({
      from: "Fursan Travel <onboarding@resend.dev>",
      to: Deno.env.get("ADMIN_EMAIL") || "your-admin-email@example.com",
      subject: `New ${formType} Submission`,
      html: `
        <h2>New form submission received:</h2>
        <p><strong>Form Type:</strong> ${formType}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      `
    });

    console.log("Admin notification email sent:", adminEmail);

    // Send confirmation email to customer
    const customerEmail = await resend.emails.send({
      from: "Fursan Travel <onboarding@resend.dev>",
      to: email,
      subject: "Thank you for contacting Fursan Travel & Tourism",
      html: `
        <h2>Dear ${name},</h2>
        <p>Thank you for reaching out to Fursan Travel & Tourism. We have received your message and our team will get back to you shortly.</p>
        <h3>Your submission details:</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Message:</strong> ${message}</p>
        <br/>
        <p>We typically respond within 24 hours during business days.</p>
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
    console.error('Error in send-contact-email function:', error);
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
