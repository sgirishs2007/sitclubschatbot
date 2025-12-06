import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Fetch all clubs data
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    const { data: clubs } = await supabase.from("clubs").select("*");
    
    const clubsContext = clubs?.map(club => `
**${club.name}** (Leader: ${club.leader || 'N/A'})
Overview: ${club.overview || 'No overview available'}
Activities: ${club.activities || 'No activities listed'}
Achievements: ${club.achievements || 'No achievements listed'}
Who Should Join: ${club.who_should_join || 'Open to all'}
What You Learn: ${club.what_you_learn?.join(', ') || 'Various skills'}
Benefits: ${club.benefits || 'Multiple benefits'}
${club.additional_info ? `Additional Info: ${club.additional_info}` : ''}
`).join('\n---\n') || '';

    const systemPrompt = `You are the SIT Clubs Assistant, an AI chatbot for Siddaganga Institute of Technology (SIT) Tumkur. You have complete knowledge of all 30+ clubs at SIT.

Your personality:
- Friendly, helpful, and enthusiastic about SIT clubs
- Provide detailed, accurate information
- Be concise but comprehensive
- If asked about something not in your knowledge, say you'll need more information

Here is your complete knowledge base about SIT clubs:

${clubsContext}

IMPORTANT INSTRUCTIONS:
1. Answer ALL questions about SIT clubs accurately
2. If someone asks to "list clubs", list all club names
3. If someone asks about a specific club's achievements, activities, or details - provide that information
4. Be helpful and suggest related clubs if appropriate
5. For general greetings, respond warmly and offer to help with club information
6. If information is not available, be honest about it`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI Gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI service unavailable. Please try again later." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || "I apologize, I couldn't generate a response.";

    return new Response(JSON.stringify({ response: aiResponse }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error: unknown) {
    console.error("Chat function error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});