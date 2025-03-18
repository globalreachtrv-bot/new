
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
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

    // Test email to admin
    const adminInfo = await transporter.sendMail({
      from: Deno.env.get("SMTP_USERNAME"),
      to: Deno.env.get("ADMIN_EMAIL"),
      subject: "Test Email - Admin Notification",
      html: `
        <h2>This is a test email to admin</h2>
        <p>If you're receiving this email, your admin notification system is working correctly.</p>
        <p>Time: ${new Date().toLocaleString()}</p>
      `,
    });

    console.log("Admin test email sent successfully:", adminInfo);

    // Test email to user (using admin email for test)
    const userInfo = await transporter.sendMail({
      from: Deno.env.get("SMTP_USERNAME"),
      to: Deno.env.get("ADMIN_EMAIL"),
      subject: "Test Email - User Confirmation",
      html: `
        <h2>This is a test email to user</h2>
        <p>If you're receiving this email, your user confirmation system is working correctly.</p>
        <p>Time: ${new Date().toLocaleString()}</p>
      `,
    });

    console.log("User test email sent successfully:", userInfo);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Test emails sent successfully", 
        adminMessageId: adminInfo.messageId,
        userMessageId: userInfo.messageId
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );

  } catch (error) {
    console.error("Error sending test emails:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
