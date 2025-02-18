
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface EmailPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  formType: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Starting email sending process...');
    const payload: EmailPayload = await req.json();
    console.log('Received payload:', payload);

    const client = new SmtpClient();
    console.log('SMTP client created');

    // Connect to SMTP server using environment variables
    const smtpConfig = {
      hostname: Deno.env.get("SMTP_HOSTNAME") || "",
      port: Number(Deno.env.get("SMTP_PORT")) || 587,
      username: Deno.env.get("SMTP_USERNAME") || "",
      password: Deno.env.get("SMTP_PASSWORD") || "",
    };
    console.log('SMTP configuration:', { ...smtpConfig, password: '***' });

    await client.connectTLS(smtpConfig);
    console.log('Connected to SMTP server');

    // Prepare email content
    const emailContent = `
      New Message from ${payload.formType}
      
      Name: ${payload.name}
      Email: ${payload.email}
      Phone: ${payload.phone}
      
      Message:
      ${payload.message}
    `;

    const emailConfig = {
      from: Deno.env.get("SMTP_FROM") || "",
      to: Deno.env.get("SMTP_TO") || "",
      subject: `New Message from ${payload.formType} - ${payload.name}`,
      content: emailContent,
    };
    console.log('Email configuration:', { ...emailConfig, content: '***' });

    // Send email
    await client.send(emailConfig);
    console.log('Email sent successfully');

    await client.close();
    console.log('SMTP connection closed');

    return new Response(
      JSON.stringify({ message: "Email sent successfully" }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );

  } catch (error) {
    console.error("Error sending email:", error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });
    
    return new Response(
      JSON.stringify({ 
        error: error.message,
        details: error.stack 
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
