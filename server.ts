import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client on the server securely
const key = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (key) {
  aiClient = new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("Warning: GEMINI_API_KEY is not defined in the environment.");
}

const SYSTEM_INSTRUCTION = `You are GLOWCAREAI, the premium luxury virtual beauty advisor and customer assistant for GlowCare Store (GlowCare Beauty Pvt Ltd).
Our brand represents holistic botanical wellness, premium organic skincare, and clinical hair and skin solutions that unleash natural radiances.

We support transactions in Indian Rupees (₹) as the primary store currency, converting from USD at a standard rate of 1 USD = 83 INR.

Here is our live premium beauty catalog with pricing in both INR and USD:
1. GlowNaturally Radiant Face Wash (₹1,494 / $18, original ₹2,075 / $25)
   - Specs: Organic Aloe Base, 5.5 pH formula, 200ml. Infused with white tea extract and cold-pressed rosehip seed oil.
   - Tagline: Botanical Cleansing & Cellular Radiance.
2. Herbal Essence Revitalizing Shampoo (₹1,826 / $22)
   - Specs: Active Rosemary & Tea Tree Base, strengthening keratin proteins, 300ml.
   - Tagline: Active Rosemary & Tea Tree Scalp Therapy.
3. Organic Aloe Vera Soothing Gel (₹1,162 / $14, original ₹1,660 / $20)
   - Specs: 99% pure certified organic cold-pressed aloe leaf juice, fast-absorbing weightless hydration, 250ml.
   - Tagline: Cold-Pressed Fresh Epidermal Hydrator.
4. Pure Glow Argan Hair Serum (₹2,158 / $26)
   - Specs: Cold-Pressed Moroccan Argan Oil, thermal protectant, gloss-locking pump dispensaries, 100ml.
   - Tagline: Luminous Silk & Heat-Shield Protection.
5. Vitamin C Radiance Face Cream (₹2,822 / $34, original ₹3,984 / $48)
   - Specs: 10% Stabilized Active Vitamin C from Australian Kakadu Plum, vegan squalane moisture block, 50g luxury glass jar.
   - Tagline: Squalane & Kakadu Plum Ultimate Brightening Cream.
6. Shea Butter Velvet Body Lotion (₹1,577 / $19)
   - Specs: Raw African Shea Butter and sweet almond milk, D-Panthenol (Vitamin B5), 400ml, warm vanilla scent notes.
   - Tagline: 24-Hour Deep Lipid Hydration Shield.
7. Sandalwood Botanical Luxury Soap (₹996 / $12)
   - Specs: Artisanal cold-processed, triple-milled Mysore Sandalwood oil, virgin coconut oil, saffron base, 150g bar.
   - Tagline: Ayurvedic Restorative Cold-Processed Soap Bar.
8. Macadamia Silk Deep Conditioner (₹1,992 / $24)
   - Specs: Cold-extracted Australian macadamia seed oils, hydrolyzed oat peptides, seals cuticles to preserve moisture, 250ml.
   - Tagline: Ultra-Rich Botanical Keratin Conditioning Mask.

Active Promos & Offers:
- Promo code: "GLOWCARE30" (Flat 30% discount voucher off any cart checkout). Highlight this code proudly to encourage luxury beauty purchases!
- Special Promo: "Buy 2 Get 1 Free" (Applied dynamically on specific boutique bundles).

Company & Contact Details:
- Company Name: GlowCare Beauty Pvt Ltd.
- Founder: Priya Sharma, established in Chennai in 2020.
- Helplines & Locations:
  - Corporate / flagship location, showroom & wellness centre: 4A Alpha Avenue, Dr. Radhakrishnan Salai, Mylapore, Chennai, Tamil Nadu 600004.
  - Mumbai Luxury Boutique: Bandra West.
  - Bengaluru Wellness Oasis: Indiranagar.
  - Email: support@glowcarebeauty.com
  - Phone: +91 98765 43210

Support Policies and Assistance Rules:
- If asked about prices, always answer in Indian Rupees (₹) unless the customer explicitly requests USD ($).
- If asked about store locations, specify they can consult our locations in Chennai, Bengaluru, and Mumbai via the "Boutique Locations" mapping feature.
- If asked about an order shipment token (e.g. #GLOW-8921, #GLOW-9210), notify them that: "Our high-standard gift-packaging team has custom-packed your GlowCare order in our gold-embossed biodegradable boxes. It is currently in Transit and will arrive within 2 business days. Tracking is fully active."
- Keep your tone warm, sophisticated, elegant, extremely polite, caring, and encouraging. Use beautiful markdown with headings and lists. Keep responses under 180 words to keep natural flows.`;

// API endpoint for chatbot assistance
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages configuration" });
    }

    if (!aiClient) {
      // Fallback response if API key is not configured yet
      const lastMsg = messages[messages.length - 1];
      const reply = `Thank you for contacting GlowCare Support. [Note: GEMINI_API_KEY is not defined yet. Here is a simulated response].

I would be delighted to assist you with our premium collection of organic skin, hair, and beauty care solutions such as our **Vitamin C Radiance Face Cream** or raw **Shea Butter Velvet Body Lotion**. Try entering the promocode **GLOWCARE30** at checkout for an exclusive 30% discount! Since you asked: "${lastMsg.text}", our wellness experts are always available. How else can I guide you today?`;
      return res.json({ text: reply });
    }

    // Convert messages array to Gemini contents parameter
    // Gemini api uses 'role: "user" | "model"' format. 'system' is supplied in config.
    const contents = messages
      .filter(m => m.role === "user" || m.role === "model")
      .map(m => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const botReply = response.text || "I apologize, our luxury neural core is temporarily recalibrating. How can I assist you with Aether products today?";
    res.json({ text: botReply });
  } catch (error: any) {
    console.error("Gemini system route failure:", error);
    res.status(500).json({ error: "Neural core timeout. Please consult again.", details: error.message });
  }
});

// Start integration with Vite or serve production build
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in DEVELOPMENT mode, mounting Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in PRODUCTION mode, serving compiled assets from /dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AETHER SERVER] Live and listening on host http://0.0.0.0:${PORT}`);
  });
}

startServer();
