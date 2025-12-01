// Name: evaluate-task

Deno.serve(async (req) => {
  // --- CORS Preflight ---
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  try {
    const body = await req.json();
    const { taskId, title, code } = body;

    if (!taskId || !title || !code) {
      return new Response(JSON.stringify({ error: "Missing fields" }), {
        status: 400,
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    }

    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!openaiKey || !supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ error: "Missing env vars" }), {
        status: 500,
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    }

    // ---- AI PROMPT ----
    const prompt = `
Score this code:
Title: ${title}
Code:
${code}

Format:
Score: <number>
Strengths:
- ...
Improvements:
- ...
Full report:
...
`;

    // ---- CALL OPENAI ----
    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openaiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const aiJson = await aiRes.json();
    const text = aiJson?.choices?.[0]?.message?.content || "";

    // Extract Score
    const scoreMatch = text.match(/Score:\s*(\d+)/i);
    const score = scoreMatch ? parseInt(scoreMatch[1]) : 70;

    // ---- Supabase Client ----
    const { createClient } = await import(
      "https://esm.sh/@supabase/supabase-js@2"
    );

    const supabase = createClient(supabaseUrl, serviceKey);

    // Auth: get user from JWT
    const jwt = (req.headers.get("Authorization") || "").replace("Bearer ", "");
    const { data: authUser } = await supabase.auth.getUser(jwt);

    const userId = authUser?.user?.id;
    if (!userId) {
      return new Response(JSON.stringify({ error: "Invalid user" }), {
        status: 403,
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    }

    // ---- Insert evaluation ----
    const { data, error } = await supabase
      .from("evaluations")
      .insert({
        task_id: taskId,
        user_id: userId,
        score,
        strengths: "",
        improvements: "",
        full_report: text,
        is_full_unlocked: false,
      })
      .select()
      .single();

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Access-Control-Allow-Origin": "*" },
      });
    }

    return new Response(JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Edge function crashed" }), {
      status: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
    });
  }
});
