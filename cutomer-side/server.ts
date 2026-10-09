import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint: AI Nutritionist Assistant
app.post("/api/ai-nutritionist", async (req, res) => {
  try {
    const { query, healthGoal, userProfile, catalog } = req.body;
    console.log("🤖 [Nutrition AI Audit] Request started");
    console.log("🤖 [Nutrition AI Audit] User question:", query || healthGoal);

    const ai = getGeminiClient();

    if (!ai) {
      console.log("🤖 [Nutrition AI Audit] No Gemini API key provided. Using catalog fallback response.");
      return res.json({
        reply: "Hello! I am your Upgrade Mandi AI Nutritionist. Based on your health goals, I recommend prioritizing fresh leafy greens, antioxidants, and low-glycemic index produce. Check out our Curated Health Boxes for targeted nutrition!",
        recommendedBoxes: ["Iron Rich Box", "Weight Loss Box"],
        recommendedItems: ["Spinach & Kale", "Pomegranate", "Green Apples", "Sprouts"],
        quickTip: "Include fiber-rich produce in every meal for sustained daily energy."
      });
    }

    const catalogSummary = (catalog?.products || [])
      .map(
        (p: any) =>
          `- ${p.name} (Category: ${p.category}, Price: ₹${p.price}, Freshness: ${p.freshnessScore}%, Health Tags: ${p.healthTags?.join(", ") || "fresh produce"}, Stock: ${p.inStock ? "Available" : "Out of stock"})`
      )
      .join("\n");

    const boxesSummary = (catalog?.healthBoxes || [])
      .map(
        (b: any) =>
          `- ${b.name} (Price: ₹${b.price}, Target Goal: ${b.targetGoal || b.description})`
      )
      .join("\n");

    const systemInstruction = `You are the AI Nutritionist expert at "Upgrade Mandi", a fresh produce and healthy food shopping app in Nagpur.
Your goal is to provide warm, scientific, practical, and empathetic dietary advice.

CURRENT UPGRADE MANDI LIVE CATALOG:
HEALTH BOXES:
${boxesSummary || "None listed"}

FRESH PRODUCE:
${catalogSummary || "None listed"}

IMPORTANT SHOPPING & CATALOG GUIDELINES:
1. Recommend specific produce or health boxes ONLY from the live catalog above if relevant to the user's query.
2. Do NOT invent products or prices that are not in the catalog.
3. If an item requested by the customer is not in the catalog, inform them politely and suggest available alternatives.
4. DO NOT provide medical diagnoses or claims to treat/cure diseases. For medical conditions, provide general nutrition guidance and advise consulting a healthcare professional.

Respond in JSON format with fields:
- reply: A concise, helpful, friendly answer (2-4 sentences max).
- recommendedBoxes: Array of box names matching their query from the live catalog.
- recommendedItems: Array of specific fruit/veg produce names from the live catalog.
- keyNutrients: Array of 2-3 key vitamins or minerals to focus on.
- quickTip: One actionable lifestyle tip.`;

    const prompt = `User Query / Goal: "${query || healthGoal || 'General health advice'}". User Profile context: ${JSON.stringify(userProfile || {})}`;

    console.log("🤖 [Nutrition AI Audit] Gemini request sent");

    let response;
    try {
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING },
              recommendedBoxes: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              recommendedItems: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              keyNutrients: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              quickTip: { type: Type.STRING }
            },
            required: ["reply", "recommendedBoxes", "recommendedItems"]
          }
        }
      });
    } catch (modelError) {
      console.warn("🤖 [Nutrition AI Audit] Retrying with gemini-1.5-flash fallback:", modelError);
      response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
        }
      });
    }

    const jsonText = response.text ? response.text.trim() : "{}";
    console.log("🤖 [Nutrition AI Audit] Response received, length:", jsonText.length);
    const data = JSON.parse(jsonText);
    res.json(data);
  } catch (error) {
    console.error("❌ [Nutrition AI Audit] Gemini request failed:", error);
    res.status(500).json({
      reply: "I'm having trouble connecting to the nutrition assistant right now. Please try again in a moment.",
      recommendedBoxes: ["Iron Rich Box", "Weight Loss Box"],
      recommendedItems: ["Fresh Spinach", "Green Apples"]
    });
  }
});

// API Endpoint: Smart Produce Search
app.post("/api/smart-search", async (req, res) => {
  try {
    const { query } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        explanation: `Showing fresh results for "${query}"`,
        keywords: [query, "fresh", "organic"]
      });
    }

    const systemInstruction = `You are a smart grocery search AI for Upgrade Mandi. Given a natural language search query (e.g. "something for stamina", "smoothie greens", "low sugar snacks"), extract key produce traits and return structured search tags.
Return JSON with:
- explanation: Short line on what produce fits this need.
- keywords: 3-5 item search terms to match (e.g., ["Beetroot", "Spinach", "Dates", "Pomegranate"]).
- matchedBox: Name of best matching box if any ("Iron Rich Box", "Weight Loss Box", "Diabetic Friendly Box", "Glowing Skin Box").`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Search term: "${query}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: { type: Type.STRING },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            matchedBox: { type: Type.STRING }
          },
          required: ["explanation", "keywords"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error) {
    console.error("Smart search error:", error);
    res.status(500).json({ explanation: `Search results for ${req.body.query}`, keywords: [req.body.query] });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
