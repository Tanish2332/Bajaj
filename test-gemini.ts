// Quick AI integration test
// IMPORTANT: Set GOOGLE_GENERATIVE_AI_API_KEY in .env before running!

import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import dotenv from "dotenv";

dotenv.config();

async function testGemini() {
  console.log("Testing Google Gemini Integration...\n");

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    console.error("❌ Error: GOOGLE_GENERATIVE_AI_API_KEY not set in .env file");
    console.log("\nPlease:");
    console.log("1. Get API key from: https://makersuite.google.com/app/apikey");
    console.log("2. Add to .env: GOOGLE_GENERATIVE_AI_API_KEY=your_key_here");
    console.log("3. Restart and try again\n");
    process.exit(1);
  }

  try {
    console.log("Question: What is the capital city of Maharashtra?");
    
    const { text } = await generateText({
      model: google("gemini-2.5-flash"),
      prompt: `Answer the following question with a SINGLE WORD only. Do not provide explanations, just one word.\n\nQuestion: What is the capital city of Maharashtra?\n\nAnswer:`,
      temperature: 0.3,
    });

    const firstWord = text.trim().split(/\s+/)[0].replace(/[.,!?;:'"()]/g, '');
    
    console.log(`AI Response: ${text}`);
    console.log(`Extracted Word: ${firstWord}\n`);
    
    if (firstWord && firstWord !== "Unknown") {
      console.log("✅ Gemini AI integration working!");
      console.log("You can now use the AI endpoint in your API.\n");
    } else {
      console.log("⚠️  Unexpected response. Check your API key or try again.\n");
    }
  } catch (error: any) {
    console.error("❌ Error:", error.message);
    console.log("\nPossible issues:");
    console.log("- Invalid API key");
    console.log("- Network connection problem");
    console.log("- API quota exceeded");
    console.log("- API key not activated\n");
  }
}

testGemini();
