const OpenAI = require("openai");
const dotenv = require("dotenv");
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateCoverLetter(req, res) {
  try {
    const { jobTitle, companyName, jobDescription, userResume } = req.body;

    if (!jobTitle || !companyName || !jobDescription || !userResume) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Debug: Check if key is loaded
    console.log(
      "OPENAI_API_KEY:",
      process.env.OPENAI_API_KEY?.slice(0, 8) + "..."
    );

    const prompt = `
You are a professional career assistant. Write a concise and personalized cover letter for the following job.
Use the applicant's resume details to highlight relevant strengths.

Job Title: ${jobTitle}
Company: ${companyName}
Job Description: ${jobDescription}
Resume: ${userResume}

Make it polite, confident, and in less than 250 words.
    `;

    // const completion = await openai.chat.completions.create({
    //   model: "gpt-4o-mini",
    //   messages: [
    //     { role: "system", content: "You are an expert HR assistant." },
    //     { role: "user", content: prompt },
    //   ],
    //   temperature: 0.8,
    // });
    const completion = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
  messages: [
    { role: "system", content: "You are an expert HR assistant." },
    { role: "user", content: prompt },
  ],
  temperature: 0.8,
});


    // Debug: Check API response
    console.log("OpenAI Response:", completion);

    const coverLetter = completion.choices[0]?.message?.content;
    if (!coverLetter) {
      return res.status(500).json({ message: "AI returned empty content" });
    }

    res.json({ success: true, coverLetter });
  } catch (err) {
    console.error("AI Error Details:", err);
    res
      .status(500)
      .json({ message: "AI generation failed", error: err.message });
  }
}

module.exports = { generateCoverLetter };
