import { generateText } from "../services/openai.js";

function buildPrompt({ type, language, tone, personal, education, skills, experience }) {
  // Keep prompt simple for MVP; we'll improve later.
  // type: "resume" | "cover_letter"
  const headings = type === "resume"
    ? "Use headings: Name, Contact, Summary, Skills, Education, Experience."
    : "Write a 1-page cover letter addressed to 'Hiring Manager' with greeting, intro, skills match, closing.";

  return `You are a professional CV/cover letter writer helping Sri Lankan job seekers.
Write a ${type.replace("_", " ")} in ${language || "English"} with a ${tone || "professional"} tone.
${headings}
Use clear bullet points. Keep it concise and clean.
Input data (use only what is provided, don't invent facts):
- Personal: ${JSON.stringify(personal)}
- Education: ${JSON.stringify(education)}
- Skills: ${skills}
- Experience: ${experience}

Return ONLY the ${type.replace("_", " ")} text.`;
}

export const router = new (await import("express")).Router();

router.post("/", async (req, res) => {
  try {
    const { type = "resume", language = "English", tone = "professional", personal = {}, education = {}, skills = "", experience = "" } = req.body || {};

    const prompt = buildPrompt({ type, language, tone, personal, education, skills, experience });
    const text = await generateText(prompt);

    res.json({ ok: true, text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err?.message || "Server error" });
  }
});
