import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt, systemPrompt, model = "mistralai/Mistral-7B-Instruct-v0.3" } = await req.json();
    const apiKey = process.env.HUGGINGFACE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "HUGGINGFACE_API_KEY is not configured in environment variables." },
        { status: 500 }
      );
    }

    // Format for Mistral Instruct
    const fullPrompt = `<s>[INST] ${systemPrompt}\n\nUser Request: ${prompt} [/INST]`;

    const response = await fetch(
      `https://api-inference.huggingface.co/models/${model}`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: fullPrompt,
          parameters: {
            max_new_tokens: 1024,
            return_full_text: false,
            temperature: 0.7,
          }
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `Hugging Face API error: ${error}` }, { status: response.status });
    }

    const result = await response.json();
    let text = "";
    
    if (Array.isArray(result)) {
      text = result[0].generated_text;
    } else {
      text = result.generated_text;
    }

    // Clean up potential markdown code blocks
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Hugging Face Text Error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate text via Hugging Face" }, { status: 500 });
  }
}
