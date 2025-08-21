import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const MODEL = "gpt-4o-mini"; // cost-effective text model

export async function generateText(prompt) {
  // Using the Responses API (recommended)
  // Docs: https://platform.openai.com/docs/api-reference/responses
  const response = await client.responses.create({
    model: MODEL,
    input: prompt,
  });
  // Convenient property provided by SDK:
  return response.output_text;
}
