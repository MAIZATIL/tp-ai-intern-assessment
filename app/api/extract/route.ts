import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Pastikan API Key ada
const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { image } = await req.json();

    // Nama model ni paling "bulletproof" dalam dokumentasi Google 2026
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
    });

    const prompt = "Extract the following from the receipt: merchant name, date (DD/MM/YYYY), total amount (number), and currency. Return ONLY a JSON object like this: {\"merchant\": \"\", \"date\": \"\", \"total\": \"\", \"currency\": \"\"}";

    // Kita guna struktur array yang paling basic
    const result = await model.generateContent([
      {
        inlineData: {
          data: image,
          mimeType: "image/jpeg"
        }
      },
      { text: prompt }
    ]);

    const response = await result.response;
    const text = response.text();
    
    // Kadang-kadang AI pulangkan ```json ... ```, kita buang tu
    const cleanJson = text.replace(/```json|```/gi, "").trim();
    
    return NextResponse.json(JSON.parse(cleanJson));

  } catch (error: any) {
    console.error("Error Detail:", error);
    
    // Kalau error 404 muncul lagi, ini bermakna library @google/generative-ai 
    // perlu diupdate, tapi kita hantar mesej ni supaya senang debug
    return NextResponse.json({ 
      error: "AI Connection Issue", 
      details: error.message 
    }, { status: 500 });
  }
}