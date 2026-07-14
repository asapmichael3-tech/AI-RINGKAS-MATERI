const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function summarize(text) {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content:
          "Kamu adalah asisten akademik. Ringkas materi dengan bahasa Indonesia yang jelas, singkat, dan mudah dipahami.",
      },
      {
        role: "user",
        content: text,
      },
    ],
    temperature: 0.3,
  });

  return response.choices[0].message.content;
}

module.exports = {
  summarize,
};