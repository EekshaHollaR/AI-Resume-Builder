import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { resumeData } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const prompt = `You are a professional resume writer. Given the following user data, generate a polished, ATS-friendly professional summary and enhance the experience descriptions with strong action verbs and quantified achievements.

User Data:
Name: ${resumeData.fullName}
Email: ${resumeData.email}
Phone: ${resumeData.phone}
Skills: ${resumeData.skills?.join(', ') || 'Not provided'}

Experience:
${resumeData.experience?.map((e: any) => `- ${e.position} at ${e.company} (${e.startDate} - ${e.endDate}): ${e.description}`).join('\n') || 'Not provided'}

Education:
${resumeData.education?.map((e: any) => `- ${e.degree} in ${e.field} from ${e.school}`).join('\n') || 'Not provided'}

Projects:
${resumeData.projects?.map((p: any) => `- ${p.name}: ${p.description} (${p.technologies})`).join('\n') || 'Not provided'}

Return a JSON object with this exact structure (no markdown, just raw JSON):
{
  "summary": "A 2-3 sentence professional summary",
  "skills": ["skill1", "skill2", ...],
  "experience": [{"id": "existing_id", "company": "...", "position": "...", "startDate": "...", "endDate": "...", "description": "enhanced description with action verbs and metrics"}]
}

Keep the existing IDs, company names, positions, and dates. Only enhance descriptions and add a summary. If skills are provided, you may reorganize or add relevant ones.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: "You are a professional resume writer. Return only valid JSON." },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited, please try again later." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Credits exhausted. Add funds in Settings > Workspace > Usage." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const aiData = await response.json();
    const content = aiData.choices?.[0]?.message?.content || "";
    
    // Parse JSON from the response, handling potential markdown wrapping
    let resume;
    try {
      const jsonStr = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      resume = JSON.parse(jsonStr);
    } catch {
      resume = { summary: content };
    }

    return new Response(JSON.stringify({ resume }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-resume error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
