// ⚠️ ခုနက Browser မှာ စမ်းလို့အောင်မြင်ခဲ့တဲ့ Key ကို ဒီမှာထည့်ပါ
const API_KEY = "AIzaSyBtdJCm4EzPVftouIImS_Hn5tMEIEwsBYg"; 

async function finalCheck() {
  console.log("🚀 Gemini AI ကို စတင်စစ်ဆေးနေပါသည်...");
  console.log("📡 Google Server သို့ လှမ်းချိတ်နေပါသည် (VPN စစ်ဆေးခြင်း)...");

  try {
    // SDK မသုံးဘဲ Direct API ကို ခေါ်ပါမည်
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "မင်္ဂလာပါ၊ မင်းက ဘယ်သူလဲ?" }] }]
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Unknown Error");
    }

    // အဖြေထွက်လာရင် အောင်မြင်သည်
    const reply = data.candidates[0].content.parts[0].text;
    
    console.log("\n✅ အောင်မြင်ပါသည်! (Success)");
    console.log("------------------------------------------------");
    console.log("Gemini ဖြေကြားချက်: ", reply);
    console.log("------------------------------------------------");
    console.log("👉 ဒီ Key နဲ့ ဒီ VPN Connection က VS Code မှာ ၁၀၀% အလုပ်လုပ်ပါတယ်။");
    console.log("👉 page.tsx ထဲမှာ စိတ်ချလက်ချ သုံးနိုင်ပါပြီ။");

  } catch (error) {
    console.log("\n❌ မအောင်မြင်ပါ (Failed):");
    console.log("အကြောင်းရင်း:", error.message);
    if (error.message.includes("404")) {
        console.log("အကြံပြုချက်: Key က မှန်ပေမယ့် Project Region မှားနေတုန်းပါပဲ။ Key အသစ်ထပ်ယူဖို့ လိုပါမယ်။");
    }
  }
}

finalCheck();