const dotenv = require("dotenv");
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

async function listMyModels() {
  console.log("Checking available models for your API Key...");
  
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error) {
      console.error("API Key Issue:", data.error.message);
    } else {
      console.log("\n--- AVAILABLE MODELS ---");
      // Filter only for models that support 'generateContent'
      const generators = data.models.filter(m => m.supportedGenerationMethods.includes("generateContent"));
      generators.forEach(m => console.log(m.name.replace("models/", "")));
      console.log("------------------------\n");
    }
  } catch (error) {
    console.error("Network Error:", error);
  }
}

listMyModels();