import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    
    // ==========================================
    // 🧠 GEMINI API INTEGRATION
    // ==========================================
    // To go live: npm install @google/generative-ai
    // Add GEMINI_API_KEY to your .env.local file.
    
    /*
    const { GoogleGenerativeAI } = require("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `You are an expert AI Fashion Stylist. The user asks: ${message}. Keep the response short, engaging, and directly related to clothing fit, color matching, and style.`;
    const result = await model.generateContent(prompt);
    const reply = result.response.text();
    */

    // Simulated Smart Response for Dev Prototyping
    const lowerMsg = message.toLowerCase();
    let reply = "That's a great question! Based on your digital Try-On output, the fabric drape and physics complement your body shape nicely. Are you looking to try other colors?";
    
    if (lowerMsg.includes('color') || lowerMsg.includes('shade')) {
      reply = "Because we algorithmically detected warm undertones in your skin, I highly recommend transitioning to deep maroon, olive green, or pastel shades for maximum contrast! 👗";
    } else if (lowerMsg.includes('fit') || lowerMsg.includes('size')) {
      reply = "Our OpenPose model mapped your shoulder width. Going with a 'Slim Fit' or 'A-Line' silhouette will perfectly accentuate your posture.";
    }

    // Adding natural latency to simulate LLM thinking
    await new Promise(r => setTimeout(r, 1200));

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Gemini Route Error", error);
    return NextResponse.json({ error: "Failed to generate styling advice." }, { status: 500 });
  }
}
