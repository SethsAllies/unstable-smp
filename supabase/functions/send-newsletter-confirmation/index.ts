import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Parse and validate request body
    let body: { email?: unknown };
    try {
      body = await req.json();
    } catch {
      console.error("Invalid JSON in request body");
      return new Response(
        JSON.stringify({ error: "Invalid JSON in request body" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { email } = body;

    // Validate email
    if (!email || typeof email !== "string") {
      console.error("Missing or invalid email parameter");
      return new Response(
        JSON.stringify({ error: "Missing or invalid email parameter" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 255) {
      console.error("Invalid email format");
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY not configured");
      return new Response(
        JSON.stringify({ error: "Email service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Sending newsletter confirmation to: ${email}`);

    // Send email using Resend API directly
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Unstable SMP <onboarding@resend.dev>",
        to: [email],
        subject: "Welcome to Unstable SMP Newsletter! 🎮",
        html: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
            <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
              <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); border-radius: 16px; padding: 40px; border: 1px solid #333;">
                <div style="text-align: center; margin-bottom: 30px;">
                  <h1 style="color: #a855f7; font-size: 28px; margin: 0 0 10px 0;">🎮 Unstable SMP</h1>
                  <p style="color: #888; font-size: 14px; margin: 0;">Welcome to the community!</p>
                </div>
                
                <div style="background: rgba(168, 85, 247, 0.1); border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                  <h2 style="color: #fff; font-size: 20px; margin: 0 0 16px 0;">You're all set! ✅</h2>
                  <p style="color: #ccc; font-size: 16px; line-height: 1.6; margin: 0;">
                    Thanks for subscribing to the Unstable SMP newsletter. You'll now receive updates about:
                  </p>
                </div>
                
                <ul style="color: #ccc; font-size: 15px; line-height: 2; padding-left: 20px; margin: 0 0 24px 0;">
                  <li>🔴 Live stream notifications</li>
                  <li>📺 New video uploads from creators</li>
                  <li>🏆 Leaderboard updates & events</li>
                  <li>📰 Server news & announcements</li>
                </ul>
                
                <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #333;">
                  <p style="color: #666; font-size: 12px; margin: 0;">
                    You're receiving this because you subscribed at Unstable SMP Dashboard.
                    <br>We'll only send important updates. No spam, ever.
                  </p>
                </div>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Resend API error:", data);
      throw new Error(data.message || "Failed to send email");
    }

    console.log("Newsletter confirmation email sent successfully:", data);

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Error sending newsletter confirmation:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
};

serve(handler);
