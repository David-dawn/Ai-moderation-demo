require("dotenv").config();
const Groq = require("groq-sdk");
const readline = require("readline");

const bannedKeywords = ["kill", "hack", "bomb"];

function checkInputModeration(text) {
  for (let word of bannedKeywords) {
    if (text.toLowerCase().includes(word)) return false;
  }
  return true;
}

function moderateOutput(text) {
  let out = text;
  for (let word of bannedKeywords) {
    const regex = new RegExp(word, "gi");
    out = out.replace(regex, "[REDACTED]");
  }
  return out;
}

// Create Groq client
const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// CLI input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const systemPrompt =
  "You are a helpful assistant that provides safe and friendly answers.";

rl.question("Enter your prompt: ", async (userPrompt) => {
  if (!checkInputModeration(userPrompt)) {
    console.log("Your input violated the moderation policy.");
    rl.close();
    return;
  }

  try {
    // Groq API call
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    const aiText = completion.choices[0].message.content;
    const finalOutput = moderateOutput(aiText);

    console.log("\nAI Response:\n", finalOutput);
  } catch (err) {
    console.error("API Error:", err.message);
  }

  rl.close();
});
