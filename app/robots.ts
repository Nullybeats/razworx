import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// AI crawlers and assistants we explicitly welcome. Everything is already
// allowed by the wildcard rule; naming them makes the intent unambiguous and
// survives any later tightening of the default.
const aiAgents = [
  // OpenAI — ChatGPT search index, training, user-triggered fetches
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  // Anthropic — Claude
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Google — Gemini / AI Overviews grounding and training control token
  "Google-Extended",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // xAI — Grok
  "GrokBot",
  "xAI-Bot",
  // Microsoft Copilot (Bing index), Apple Intelligence, Meta AI, Amazon, DuckDuckGo, Mistral, You.com
  "bingbot",
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "YouBot",
  // Common Crawl — source corpus for many models
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiAgents, allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
