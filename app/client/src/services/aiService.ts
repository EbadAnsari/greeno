import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "@shared/types";
import { AiNutritionistResponse } from "../types";

export interface CatalogContext {
	products: Product[];
}

export const askAiNutritionist = async (
	queryText: string,
	catalog?: CatalogContext,
	userProfile?: Record<string, any>,
): Promise<AiNutritionistResponse> => {
	if (import.meta.env.DEV) {
		console.log("🤖 [Nutrition AI Audit] Request started");
		console.log("🤖 [Nutrition AI Audit] User question:", queryText);
	}

	// Path A: Try Express server backend endpoint first
	try {
		const res = await fetch("/api/ai-nutritionist", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				query: queryText,
				catalog,
				userProfile,
			}),
		});

		if (res.ok) {
			const data: AiNutritionistResponse = await res.json();
			if (import.meta.env.DEV) {
				console.log(
					"🤖 [Nutrition AI Audit] Server response received, reply length:",
					data.reply?.length || 0,
				);
			}
			if (data && data.reply) {
				return data;
			}
		}
	} catch (err) {
		if (import.meta.env.DEV) {
			console.warn(
				"🤖 [Nutrition AI Audit] Server endpoint fetch failed, evaluating client SDK fallback...",
				err,
			);
		}
	}

	// Path B: Client-side Gemini SDK fallback if VITE_GEMINI_API_KEY is defined
	const clientApiKey = import.meta.env.VITE_GEMINI_API_KEY;
	if (clientApiKey) {
		try {
			const ai = new GoogleGenAI({ apiKey: clientApiKey });
			const catalogSummary = (catalog?.products || [])
				.map(
					(p) =>
						`- ${p.name} (Category: ${p.category}, Price: ₹${p.pricing.price}, Freshness: ${p.freshness.score}%, Stock: ${p.availability.inStock ? "Available" : "Out of stock"})`,
				)
				.join("\n");

			const systemInstruction = `You are the AI Nutritionist expert at "Upgrade Mandi", a fresh produce and healthy food shopping app in Nagpur.
Provide warm, scientific, practical dietary advice.

CURRENT UPGRADE MANDI LIVE CATALOG:
HEALTH BOXES:

FRESH PRODUCE:
${catalogSummary || "None listed"}

IMPORTANT:
1. Recommend specific produce or health boxes ONLY from the live catalog above.
2. Do NOT invent products or prices.
3. For medical conditions, provide general nutrition guidance only and advise consulting a healthcare professional.

Respond in JSON format:
{
  "reply": "2-4 sentences concise advice",
  "recommendedBoxes": ["Box Name"],
  "recommendedItems": ["Item Name"],
  "quickTip": "Actionable tip"
}`;

			const response = await ai.models.generateContent({
				model: "gemini-2.5-flash",
				contents: `User Query: "${queryText}". Profile: ${JSON.stringify(userProfile || {})}`,
				config: {
					systemInstruction,
					responseMimeType: "application/json",
					responseSchema: {
						type: Type.OBJECT,
						properties: {
							reply: { type: Type.STRING },
							recommendedBoxes: {
								type: Type.ARRAY,
								items: { type: Type.STRING },
							},
							recommendedItems: {
								type: Type.ARRAY,
								items: { type: Type.STRING },
							},
							quickTip: { type: Type.STRING },
						},
						required: [
							"reply",
							"recommendedBoxes",
							"recommendedItems",
						],
					},
				},
			});

			const jsonText = response.text ? response.text.trim() : "{}";
			const data: AiNutritionistResponse = JSON.parse(jsonText);
			if (data && data.reply) {
				return data;
			}
		} catch (clientErr) {
			if (import.meta.env.DEV) {
				console.error(
					"❌ [Nutrition AI Audit] Gemini client request failed:",
					clientErr,
				);
			}
		}
	}

	// Path C: Graceful human-friendly fallback message if no API key or network fails
	if (import.meta.env.DEV) {
		console.error(
			"❌ [Nutrition AI Audit] All AI paths exhausted. Returning graceful fallback message.",
		);
	}

	return {
		reply: "I'm having trouble connecting to the nutrition assistant right now. Please try again in a moment.",
		recommendedBoxes: ["Iron Rich Box", "Weight Loss Box"],
		recommendedItems: ["Fresh Spinach", "Green Apples"],
		quickTip:
			"Focus on eating fresh, whole produce every day for optimal health.",
	};
};
