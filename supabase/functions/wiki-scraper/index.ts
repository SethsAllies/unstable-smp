import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const WIKI_BASE = "https://unstable-universe-mc.fandom.com";
const API_URL = `${WIKI_BASE}/api.php`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify admin via JWT
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const userId = claimsData.claims.sub;

    // Check admin role
    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleData) {
      return new Response(JSON.stringify({ error: "Admin access required" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Use service role for inserts
    const adminClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    console.log("Starting wiki scrape from", WIKI_BASE);

    // Fetch pages from the wiki using MediaWiki API
    // Get all pages in main namespace
    const params = new URLSearchParams({
      action: "query",
      list: "allpages",
      aplimit: "50",
      apnamespace: "0",
      format: "json",
    });

    const pagesResponse = await fetch(`${API_URL}?${params}`);
    const pagesData = await pagesResponse.json();

    if (!pagesData.query?.allpages) {
      return new Response(
        JSON.stringify({ error: "No pages found on wiki", articlesAdded: 0, articlesUpdated: 0 }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const pages = pagesData.query.allpages;
    let articlesAdded = 0;
    let articlesUpdated = 0;

    // Category detection keywords
    const categoryKeywords: Record<string, string[]> = {
      Episode: ["episode", "ep.", "ep ", "season", "part"],
      Character: ["character", "player", "member", "spoke", "parrot", "wemmbu", "flame"],
      Event: ["event", "war", "battle", "tournament", "fight", "raid"],
      Lore: ["lore", "story", "history", "origin", "timeline", "wiki"],
    };

    function detectCategory(title: string): string {
      const lower = title.toLowerCase();
      for (const [cat, keywords] of Object.entries(categoryKeywords)) {
        if (keywords.some((kw) => lower.includes(kw))) return cat;
      }
      return "Lore";
    }

    // Process each page
    for (const page of pages) {
      try {
        // Fetch page extract (summary)
        const extractParams = new URLSearchParams({
          action: "query",
          pageids: page.pageid.toString(),
          prop: "extracts|pageimages|revisions",
          exintro: "true",
          explaintext: "true",
          exsentences: "5",
          piprop: "thumbnail",
          pithumbsize: "400",
          rvprop: "timestamp",
          format: "json",
        });

        const extractResponse = await fetch(`${API_URL}?${extractParams}`);
        const extractData = await extractResponse.json();
        const pageData = extractData.query?.pages?.[page.pageid];

        if (!pageData || !pageData.extract) continue;

        const title = pageData.title;
        const summary = pageData.extract.substring(0, 500);
        const thumbnail = pageData.thumbnail?.source || null;
        const lastRevision = pageData.revisions?.[0]?.timestamp || new Date().toISOString();
        const url = `${WIKI_BASE}/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
        const category = detectCategory(title);

        // Check if article already exists
        const { data: existing } = await adminClient
          .from("wiki_articles")
          .select("id, last_updated")
          .eq("title", title)
          .maybeSingle();

        if (existing) {
          // Update if wiki has newer revision
          if (new Date(lastRevision) > new Date(existing.last_updated)) {
            await adminClient
              .from("wiki_articles")
              .update({ summary, thumbnail, last_updated: lastRevision, url, category })
              .eq("id", existing.id);
            articlesUpdated++;
          }
        } else {
          // Insert new article
          await adminClient.from("wiki_articles").insert({
            title,
            summary,
            category,
            url,
            thumbnail,
            last_updated: lastRevision,
          });
          articlesAdded++;
        }

        console.log(`Processed: ${title} (${category})`);
      } catch (e) {
        console.error(`Failed to process page ${page.title}:`, e);
      }
    }

    console.log(`Scrape complete: ${articlesAdded} added, ${articlesUpdated} updated`);

    return new Response(
      JSON.stringify({ success: true, articlesAdded, articlesUpdated, totalPages: pages.length }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Wiki scraper error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
