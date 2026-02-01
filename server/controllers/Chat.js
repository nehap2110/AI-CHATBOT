import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

export default chat = async(req,res)=>{
     try {
    const { message } = req.body;
    console.log("🔥 THIS IS THE RUNNING FILE 🔥");
    console.log("message")


    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
    });

   const reply =
      response?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "No response from Gemini";

    res.json({ reply });

    

   
  } catch (err) {
    console.error("🔥 Gemini Error:", err);
    res.status(500).json({ error: err.message });
  }
}