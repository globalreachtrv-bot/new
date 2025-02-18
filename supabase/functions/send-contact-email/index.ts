
import { serve } from "https://deno.fresh.dev/std@v1/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4';
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const adminEmail = "your-email@example.com"; // Replace with your email

const client = new SmtpClient();

serve(async (req) => {
  try {
    const { name, email, phone, message, formType } = await req.json();

    // Configure SMTP client
    await client.connectTLS({
      hostname: Deno.env.get("SMTP_HOSTNAME") || "",
      port: Number(Deno.env.get("SMTP_PORT")) || 587,
      username: Deno.env.get("SMTP_USERNAME") || "",
      password: Deno.env.get("SMTP_PASSWORD") || "",
    });

    // Send notification email to admin
    await client.send({
      from: Deno.env.get("SMTP_USERNAME") || "",
      to: adminEmail,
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
        - Email: info@fursannajd.com

        Best regards,
        Fursan Najd Travel & Tourism Team
      `,
    });

    await client.close();

    // Store the submission in the database
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    await supabaseClient
      .from('form_submissions')
      .insert([
        {
          name,
          email,
          phone,
          message,
          form_type: formType
        }
      ]);

    return new Response(
      JSON.stringify({ message: "Emails sent successfully" }),
      {
        headers: { "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: "Failed to send emails" }),
      {
        headers: { "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
