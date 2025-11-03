import OpenAI from "openai";

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export interface LLMResponse {
  response: string;
  promptTokens: number;
  completionTokens: number;
}

export async function callGroq(
  model: string,
  prompt: string,
): Promise<LLMResponse> {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("Groq API key not configured");
  }

  try {
    const completion = await groq.chat.completions.create({
      model,
      messages: [{ role: "user", content: prompt }],
      max_completion_tokens: 1000,
    });

    const response = completion.choices[0]?.message?.content || "";
    const promptTokens = completion.usage?.prompt_tokens || 0;
    const completionTokens = completion.usage?.completion_tokens || 0;

    return { response, promptTokens, completionTokens };
  } catch (error) {
    console.error("Groq API error:", error);
    throw new Error(
      `Groq API error: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}
