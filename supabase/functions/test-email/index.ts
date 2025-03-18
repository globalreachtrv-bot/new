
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

    // Test data for booking simulation
    const testBookingData = {
      fullName: "Test Customer",
      email: Deno.env.get("ADMIN_EMAIL"), // Using admin email for test
      phone: "+966500000000",
      packageType: "Indonesia Premium Package",
      price: "9,915",
      date: new Date().toISOString(),
      guests: "2",
      formType: "Indonesia Package Booking"
    };

    // Test email to admin with new template
    const adminInfo = await transporter.sendMail({
      from: Deno.env.get("SMTP_USERNAME"),
      to: Deno.env.get("ADMIN_EMAIL"),
      subject: "Test Email - Admin Booking Notification",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 5px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://fursantravelsa.com/wp-content/uploads/2021/10/fursan-2-1-2.png" alt="Fursan Travel Logo" style="max-width: 150px;">
            <h2 style="color: #333; margin-top: 10px;">New Booking: Test Customer</h2>
          </div>
          
          <div style="background-color: #f7f7f7; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
            <h3 style="color: #333; margin-top: 0;">Customer Information:</h3>
            <p style="margin: 5px 0;"><strong>Name:</strong> Test Customer</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> ${Deno.env.get("ADMIN_EMAIL")}</p>
            <p style="margin: 5px 0;"><strong>Phone:</strong> +966500000000</p>
            <p style="margin: 5px 0;"><strong>Number of Guests:</strong> 2</p>
          </div>
          
          <div style="background-color: #f7f7f7; padding: 15px; border-radius: 5px;">
            <h3 style="color: #333; margin-top: 0;">Booking Details:</h3>
            <p style="margin: 5px 0;"><strong>Package:</strong> Indonesia Premium Package</p>
            <p style="margin: 5px 0;"><strong>Price:</strong> 9,915 SAR</p>
            <p style="margin: 5px 0;"><strong>Check-in Date:</strong> ${new Date().toLocaleDateString()}</p>
          </div>
          
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; color: #777; font-size: 12px;">
            <p>This is a test email. Form submission time: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
    });

    console.log("Admin test email sent successfully:", adminInfo);

    // Test email to customer with new template
    const userInfo = await transporter.sendMail({
      from: Deno.env.get("SMTP_USERNAME"),
      to: Deno.env.get("ADMIN_EMAIL"), // Using admin email for test
      subject: "Test Email - Customer Booking Confirmation",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 5px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://fursantravelsa.com/wp-content/uploads/2021/10/fursan-2-1-2.png" alt="Fursan Travel Logo" style="max-width: 150px;">
            <h2 style="color: #333; margin-top: 10px;">Thank You for Your Booking</h2>
          </div>
          
          <div style="margin-bottom: 20px;">
            <p>Dear Test Customer,</p>
            <p>Thank you for choosing Fursan Travel & Tourism. We have received your Indonesia Package Booking request and will process it shortly.</p>
          </div>
          
          <div style="background-color: #f7f7f7; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
            <h3 style="color: #333; margin-top: 0;">Your Booking Details:</h3>
            <p style="margin: 5px 0;"><strong>Package:</strong> Indonesia Premium Package</p>
            <p style="margin: 5px 0;"><strong>Price:</strong> 9,915 SAR</p>
            <p style="margin: 5px 0;"><strong>Check-in Date:</strong> ${new Date().toLocaleDateString()}</p>
            <p style="margin: 5px 0;"><strong>Number of Guests:</strong> 2</p>
          </div>
          
          <div style="margin-bottom: 20px;">
            <p>Our team will review your request and get back to you soon. If you have any immediate questions, please contact us:</p>
            <ul style="padding-left: 20px;">
              <li>WhatsApp: +966535199242</li>
              <li>Email: ${Deno.env.get("ADMIN_EMAIL")}</li>
            </ul>
          </div>
          
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
            <p style="font-weight: bold;">Best regards,<br/>Fursan Travel & Tourism Team</p>
          </div>
        </div>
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
