// @ts-nocheck
import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  // Key ကို Vercel Environment Variable (Server Secret) ကနေ ယူပါမယ်
  const apiKey = process.env.GEMINI_API_KEY; 

  try {
    const body = await req.json();
    const { prompt } = body;

    if (!apiKey) {
      return NextResponse.json({ error: "API Key is missing from Server Environment." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    // Stable Model ကို သုံးပါ
    const model = genAI.getGenerativeModel({ model: "gemini-pro" }); 

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return NextResponse.json({ text: response.text() });
  } catch (error: any) {
    console.error("Vercel Server Error:", error.message);
    return NextResponse.json({ error: "Gemini Service Error (Vercel): " + error.message }, { status: 500 });
  }
}