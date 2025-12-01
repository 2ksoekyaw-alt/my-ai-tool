const { GoogleGenerativeAI } = require("@google/generative-ai");

// ⚠️ Debug တုန်းက အောင်မြင်ခဲ့တဲ့ Key ကို ဒီမှာထည့်ပါ
const API_KEY = "AIzaSyBtdJCm4EzPVftouIImS_Hn5tMEIEwsBYg"; 

async function testGeminiPro() {
  console.log("🚀 gemini-pro ကို စမ်းသပ်နေပါသည်...");

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // ဒီနေရာမှာ gemini-pro ကို သုံးထားပါတယ်
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = "မင်္ဂလာပါ၊ မင်းအလုပ်လုပ်နေပြီလား?";
    
    console.log("📡 Google Server သို့ လှမ်းမေးနေသည်...");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log("\n✅ အောင်မြင်ပါသည်! ရလဒ်ထွက်လာပါပြီ:");
    console.log("------------------------------------------------");
    console.log(text);
    console.log("------------------------------------------------");
    console.log("👉 Web App ထဲမှာ gemini-pro ကို စိတ်ချလက်ချ သုံးနိုင်ပါပြီ။");

  } catch (error) {
    console.log("\n❌ Error ဖြစ်သွားပါသည်:");
    console.log(error.message);
  }
}

testGeminiPro();