import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt, apiKey } = body; 

    if (!apiKey) {
      return NextResponse.json({ error: "API Key is required to proceed." }, { status: 400 });
    }

    // ⚠️ User ပေးသော Key ဖြင့် ချိတ်ဆက်ခြင်း
    const genAI = new GoogleGenerativeAI(apiKey);
    // route.ts ဖိုင်ထဲမှာ
// route.ts ဖိုင်ထဲမှာ
// ...
// ⚠️ ဆရာတောင်းဆိုတဲ့ gemini-2.5-flash ကို ပြန်ပြောင်းပေးလိုက်ပါပြီ
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); 
// ...
// ... 

    // System Prompt ထည့်သွင်းခြင်း (မြန်မာစာ အရည်အသွေးအတွက်)
    const contents = [
        { 
            role: "system", 
            parts: [{ text: "You are a professional content creator. Write answers in highly fluent, natural, and polite Burmese language." }]
        },
        { 
            role: "user", 
            parts: [{ text: prompt }] 
        }
    ];

    const result = await model.generateContent({ contents });
    const response = await result.response;

    return NextResponse.json({ text: response.text() });
  } catch (error: any) {
    console.error("Vercel Server Error:", error.message);
    let errorMessage = "Gemini Service Error. Check if your API Key is correct.";
    
    // Model not found or invalid key errors
    if (error.message.includes("404") || error.message.includes("not found")) {
        errorMessage = "Error 404: Model Not Found for this Key/Region. Check Key Validity.";
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}