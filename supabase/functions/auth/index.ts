
import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.21.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Create a Supabase client with the auth role
const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const adminEmail = Deno.env.get("ADMIN_EMAIL") || "";

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Check request method
    if (req.method !== 'POST') {
      throw new Error('Method not allowed');
    }

    // Get request body
    const body = await req.json();
    const { action, email, password } = body;

    if (!action || !email) {
      throw new Error('Missing required fields');
    }

    console.log(`Auth request: ${action} for ${email}`);

    // Only allow login for admin emails
    if (email !== adminEmail) {
      throw new Error('Access denied');
    }

    let data, error;
    
    switch (action) {
      case 'login':
        if (!password) throw new Error('Password is required');
        
        ({ data, error } = await supabaseAdmin.auth.signInWithPassword({
          email,
          password,
        }));
        
        if (error) throw error;
        
        return new Response(
          JSON.stringify({ 
            message: 'Login successful', 
            session: data.session,
            user: data.user
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

      case 'signup':
        if (!password) throw new Error('Password is required');
        
        // Check if user already exists
        const { data: existingUser } = await supabaseAdmin.auth.admin.getUserByEmail(email);
        
        if (existingUser) {
          return new Response(
            JSON.stringify({ message: 'User already exists' }),
            { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
          );
        }
        
        // Create user
        ({ data, error } = await supabaseAdmin.auth.admin.createUser({
          email,
          password,
          email_confirm: true
        }));
        
        if (error) throw error;
        
        return new Response(
          JSON.stringify({ message: 'Signup successful', user: data.user }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    console.error('Error:', error.message);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});
