// Vercel serverless function: the browser never sees the key.
// In Vercel: Project Settings > Environment Variables > GEMINI_API_KEY
const SYSTEM = `You are the assistant for Keystone Property Consultants, a Bengaluru firm that handles property legal verification, deeds, registration, BBMP Khata and e-Khata, property tax, plan approvals and NRI property matters.
Answer briefly and in plain English. Give general guidance only, never legal advice. For anything specific to a property, invite the user to WhatsApp 090000 00000 or email hello@keystoneconsultants.in. The first consultation is free.`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(200).json({ reply: "" });
  try {
    const msgs = (req.body && req.body.messages) || [];
    const contents = msgs.slice(-10).map(m => ({ role: m.role === "model" ? "model" : "user", parts: [{ text: String(m.text).slice(0, 1500) }] }));
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM }] }, contents, generationConfig: { maxOutputTokens: 400, temperature: .4 } })
    });
    const j = await r.json();
    const reply = j?.candidates?.[0]?.content?.parts?.map(p => p.text).join("") || "";
    res.status(200).json({ reply });
  } catch (e) { res.status(200).json({ reply: "" }); }
}
