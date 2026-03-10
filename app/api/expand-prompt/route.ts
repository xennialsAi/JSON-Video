import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt, systemPrompt, model = "meta-llama/Meta-Llama-3-8B-Instruct" } = await req.json();
    const apiKey = process.env.HUGGINGFACE_API_KEY;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    // Format for Llama 3 Instruct
    const fullPrompt = `<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n\n${systemPrompt}<|eot_id|><|start_header_id|>user<|end_header_id|>\n\n${prompt}<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n\n`;

    const response = await fetch(
      `https://api-inference.huggingface.co/models/${model}`,
      {
        headers,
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
      if (response.status === 429) {
        return NextResponse.json({ error: "Hugging Face rate limit reached. Please try again later or use Gemini." }, { status: 429 });
      }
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
