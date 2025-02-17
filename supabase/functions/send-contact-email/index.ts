
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface EmailRequest {
  name: string;
  email: string;
  phone: string;
  message: string;
  formType: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, message, formType }: EmailRequest = await req.json();

    // Send confirmation email to the customer
    await resend.emails.send({
      from: "Fursan Najd Travel <rashed.mjm@gmail.com>",
      to: [email],
      subject: "We received your message!",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Thank you for contacting us, ${name}!</h1>
          <p>We have received your message and will get back to you as soon as possible.</p>
          <p>Your message details:</p>
          <ul>
            <li>Name: ${name}</li>
            <li>Phone: ${phone}</li>
            <li>Email: ${email}</li>
            <li>Form Type: ${formType}</li>
          </ul>
          <p style="margin-top: 20px;">Best regards,<br>Fursan Najd Travel Team</p>
        </div>
      `,
    });

    // Send notification email to the admin
    await resend.emails.send({
      from: "Fursan Najd Travel <rashed.mjm@gmail.com>",
      to: ["rashed.mjm@gmail.com"],
      subject: `New ${formType} Submission`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">New Message from ${name}</h1>
          <h2>Contact Details:</h2>
          <ul>
            <li>Name: ${name}</li>
            <li>Phone: ${phone}</li>
            <li>Email: ${email}</li>
            <li>Form Type: ${formType}</li>
          </ul>
          <h2>Message:</h2>
          <p style="background: #f5f5f5; padding: 15px; border-radius: 5px;">${message}</p>
        </div>
      `,
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
