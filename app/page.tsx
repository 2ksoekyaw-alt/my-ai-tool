"use client";
import { useState } from "react";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  // User က ဖြည့်မယ့် Key ကို သိမ်းထားမယ့် State
  const [userApiKey, setUserApiKey] = useState(""); 
  
  const generateContent = async () => {
    if (!userApiKey) { 
      setResult("Error: ကျေးဇူးပြု၍ API Key ကို အရင်ဖြည့်ပါ (BYOK Model)");
      return;
    }
    if (!inputText) return;
    setLoading(true);
    setResult("");

    try {
      // Backend Route ကို ခေါ်ဆိုခြင်း
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          prompt: inputText,
          apiKey: userApiKey // ⚠️ User ဖြည့်ထားတဲ့ Key ကို Server ဆီ ပို့လိုက်ပါပြီ
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Connection Error");
      }

      setResult(data.text);
      
    } catch (error: any) {
      setResult(`Error: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 bg-gray-900 text-white flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8 text-blue-400">Gemini 2.5 Flash (BYOK)</h1>
      
      <div className="w-full max-w-md space-y-4">
        
        {/* 🔑 API Key ထည့်သွင်းမည့် Input Field */}
        <input 
            type="text"
            placeholder="မိမိ၏ Gemini API Key ကို ဤနေရာတွင် ထည့်ပါ"
            value={userApiKey}
            onChange={(e) => setUserApiKey(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none focus:border-blue-500 text-sm"
        />

        {/* စာရိုက်ကွက် */}
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Gemini ကို ခိုင်းကြည့်ပါ..."
          className="w-full h-32 p-4 rounded-lg bg-gray-800 border border-gray-600 text-white resize-none"
        />
        
        <button 
          onClick={generateContent}
          disabled={loading}
          className="w-full py-3 px-6 rounded-lg bg-blue-600 hover:bg-blue-700 font-bold"
        >
          {loading ? "ရေးနေပါသည်..." : "Gemini ဖြင့် ရေးမည်"}
        </button>

        {result && (
          <div className="mt-8 p-6 bg-gray-800 rounded-lg border border-gray-700">
            <p className="whitespace-pre-wrap leading-relaxed text-gray-200">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}