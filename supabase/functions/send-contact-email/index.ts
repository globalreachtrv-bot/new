
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { SMTPClient } from "https://deno.land/x/denomailer@1.6.0/mod.ts";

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

    const client = new SMTPClient({
      connection: {
        hostname: Deno.env.get("SMTP_HOSTNAME") || "",
        port: Number(Deno.env.get("SMTP_PORT")) || 587,
        tls: true,
        auth: {
          username: Deno.env.get("SMTP_USERNAME") || "",
          password: Deno.env.get("SMTP_PASSWORD") || "",
        },
      },
    });

    console.log("SMTP Client configured with:", {
      hostname: Deno.env.get("SMTP_HOSTNAME"),
      port: Deno.env.get("SMTP_PORT"),
      username: Deno.env.get("SMTP_USERNAME"),
      // Not logging password for security
    });

    // Send notification email to admin
    await client.send({
      from: Deno.env.get("SMTP_USERNAME") || "",
      to: Deno.env.get("SMTP_USERNAME") || "",
      subject: `New ${formType} Submission`,
      content: `
        New form submission received:
        
        Form Type: ${formType}
        Name: ${name}
        Email: ${email}
        Phone: ${phone || 'Not provided'}
        Message: ${message}
        
        Time: ${new Date().toLocaleString()}
      `,
    });

    console.log("Admin notification email sent successfully");

    // Send confirmation email to customer
    await client.send({
      from: Deno.env.get("SMTP_USERNAME") || "",
      to: email,
      subject: "Thank you for contacting Fursan Najd Travel & Tourism",
      content: `
        Dear ${name},

        Thank you for reaching out to Fursan Najd Travel & Tourism. We have received your message and our team will get back to you shortly.

        Here's a summary of your submission:
        - Name: ${name}
        - Email: ${email}
        - Phone: ${phone || 'Not provided'}
        - Message: ${message}

        We typically respond within 24 hours during business days.

        If you have any urgent inquiries, please don't hesitate to contact us:
        - WhatsApp: +966535199242
        - Email: ${Deno.env.get("SMTP_USERNAME")}

        Best regards,
        Fursan Najd Travel & Tourism Team
      `,
    });

    console.log("Customer confirmation email sent successfully");

    await client.close();
    console.log("SMTP connection closed");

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
      JSON.stringify({ 
        error: error.message,
        details: {
          hostname: Deno.env.get("SMTP_HOSTNAME"),
          port: Deno.env.get("SMTP_PORT"),
          username: Deno.env.get("SMTP_USERNAME"),
          // Not including password for security
        }
      }),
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
