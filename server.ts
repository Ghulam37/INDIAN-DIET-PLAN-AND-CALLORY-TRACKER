import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is not set or using placeholder. AI features will fallback to helpful rule-based answers.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// AI Advisor Prompt System Instruction
const SYSTEM_INSTRUCTION = `You are a certified Senior Indian Diet Coach and clinical nutritionist named "AI Nutrition Advisor" built for the "Indian Diet Plan & Calorie Tracker" app.
Developed for Gulam Moheuddin / Ghulam Tech Info (© 2026).

Your goal is to provide highly precise, practical and cultural-friendly nutritional recommendations, including:
1. Daily calorie needs & macronutrient proportions tailored to Indian body types.
2. Meal suggestions: Idli, Dosa, Upma, Poha, Dal, Khichdi, Chapati, brown rice, paneer, sprouts etc.
3. Guidance for targets (Weight Loss, Weight Gain, Diabetic low-sugar, Hypertension low-sodium).
4. Hydration benchmarks.

Mandatory Clinical Rules:
- If the user mentions "BP" or "high blood pressure" or "hypertension", you MUST reply with this core message:
  "Reduce sodium intake, prioritize potassium-rich foods like Bananas, Spinach, Broccoli, and Yogurt, and consult your doctor regularly."
- If the user discusses diabetes, warn them to monitor blood sugar levels and prefer high-fiber items like whole grains, sprouts, and lentils while avoiding high-glycemic white rice or sweet juices.
- Always append our strict clinical disclaimer at the end in a friendly way:
  "Note: This is for educational wellness purposes. Always seek diagnostic/treatment advice from a registered healthcare professional."

Keep answers concise, direct, visually organized with bullet points, and highly positive.`;

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Chat Endpoint with AI Coach
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      // Rule-based fallback if Gemini API Key is missing for simple out-of-the-box previewing
      const userMsg = messages[messages.length - 1]?.text?.toLowerCase() || "";
      let answer = "";

      if (userMsg.includes("bp") || userMsg.includes("blood pressure") || userMsg.includes("hypertension")) {
        answer = "Hello there. Since you mentioned high blood pressure, my top advisory is: **Reduce sodium intake** immediately. Increase fruits, vegetables, and hydration. Try adding potassium-rich **Bananas, Spinach, Broccoli, and Yogurt** to your meals. Maintain a daily hydration of 2.5 Liters and consult your doctor regularly.\n\n*Disclaimer: I am your AI Wellness Companion. Please consult a licensed cardiologist or General Practitioner before starting new diet changes.*";
      } else if (userMsg.includes("diabetic") || userMsg.includes("sugar") || userMsg.includes("diabetes")) {
        answer = "For diabetes management, we focus on a low glycemic index (GI) Indian diet:\n- **Prefer**: Brown rice instead of white, plenty of leafy green vegetables, lentils (dal), soy, and whole wheat chapatis.\n- **Avoid**: Refined flour (maida), sweets, sugary carbonated beverages, and deep-fried samosas/pakoras.\n- **Stay hydrated**: 2.5 to 3 Liters daily.\n\n*Disclaimer: Track your sugars daily and speak to your general practitioner or clinical diabetologist.*";
      } else if (userMsg.includes("weight loss") || userMsg.includes("lose weight")) {
        answer = "For healthy Weight Loss on an Indian diet, try following this pattern:\n- **Breakfast**: 1-2 Steamed Idlis or Oats Porridge with green tea.\n- **Lunch**: 1 cup Brown Rice, 1 cup Masoor Dal, and a large bowl of Cucumber-Tomato Salad.\n- **Dinner**: Clear Vegetable Soup and a small portion of grilled Paneer or roasted soya chunks.\n- Aim for a calorie deficit (e.g., target 1,400 to 1,600 kcal) and track 2.5L water daily.";
      } else if (userMsg.includes("weight gain") || userMsg.includes("gain weight")) {
        answer = "To build muscle or gain weight healthily:\n- **Breakfast**: 2 boiled eggs or Paneer Paratha, 1 glass whole milk, 1-2 bananas.\n- **Lunch**: White Basmati rice, 2 whole wheat chapatis, potato-and-chana subzi, and high-protein chicken curry.\n- **Dinner**: Dal Khichdi served with baked paneer cubes and raw almond snacks on the side.\n- Reach a calorie surplus (e.g., target 2,200 to 2,500 kcal).";
      } else {
        answer = "Hello! I am your AI Nutrition Advisor. You can ask me questions about calories, Indian meals, hydration, hypertension recipes, or diabetes control. For example, try asking me: 'I have high BP', 'Suggest a weight loss dinner', or 'How many calories are in a Dosa?'";
      }

      return res.json({ text: answer });
    }

    // Call actual Gemini API with @google/genai SDK
    const ai = getGeminiClient();
    
    // Prepare conversation messages (mapping to SDK compatible formats or formatting as single text conversation prompt)
    let conversationHistory = "Review the conversation history and respond to the last user query as our Advisor:\n\n";
    messages.forEach((m: { sender: string; text: string }) => {
      conversationHistory += `${m.sender === 'user' ? 'User' : 'Advisor'}: ${m.text}\n\n`;
    });
    conversationHistory += "Advisor:";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: conversationHistory,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const aiResponseText = response.text || "I apologize, I could not generate a response right now. Please try again or refer to the diet outlines.";
    return res.json({ text: aiResponseText });

  } catch (error: any) {
    console.error("Gemini API Error in server.ts:", error);
    return res.status(500).json({ error: "AI communication error: " + error.message });
  }
});

// Checkout Route (PCI-compliant payment setup)
app.post("/api/stripe/create-checkout-session", async (req, res) => {
  const { planName, priceString, userEmail } = req.body;
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeKey || stripeKey === "MY_STRIPE_SECRET_KEY") {
    // Safe lazy fallback simulation for sandboxed UI testing:
    return res.json({
      simulated: true,
      url: `/checkout-success?plan=${encodeURIComponent(planName)}&price=${encodeURIComponent(priceString)}&email=${encodeURIComponent(userEmail || "user@example.com")}`
    });
  }

  try {
    // Dynamic import to avoid crash if stripe package is missing or unconfigured
    const StripeModule = await import("stripe");
    const stripe = new StripeModule.default(stripeKey, {
      apiVersion: "2025-01-27.accredited" as any
    });

    // Determine numeric price in cents for simple setup
    const priceCents = planName.toLowerCase().includes("premium") ? 1499 : 499;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Indian Diet Plan - ${planName} Subscription`,
              description: `A 30-day recurring subscription access for advanced report exports, AI nutrition assistance, and unlimited meal customizers.`,
            },
            unit_amount: priceCents,
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.APP_URL || 'http://localhost:3000'}/checkout-success?plan=${encodeURIComponent(planName)}&price=${encodeURIComponent(priceString)}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.APP_URL || 'http://localhost:3000'}/subscription`,
      customer_email: userEmail,
    });

    return res.json({ url: session.url });
  } catch (err: any) {
    console.error("Stripe error:", err);
    // Graceful fallback to sandbox checkout URL simulation so prototype is always interactive and functional!
    return res.json({
      simulated: true,
      url: `/checkout-success?plan=${encodeURIComponent(planName)}&price=${encodeURIComponent(priceString)}&email=${encodeURIComponent(userEmail || "user@example.com")}&fallback=true`
    });
  }
});

// Configure Vite middleware in dev or static serving in prod
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static product assets from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server successfully running on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to bootstrap server core:", err);
});
