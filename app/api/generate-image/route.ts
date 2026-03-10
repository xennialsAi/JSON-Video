import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { 
      prompt, 
      negative_prompt,
      guidance_scale,
      seed,
      model = "black-forest-labs/FLUX.1-schnell" 
    } = await req.json();
    const apiKey = process.env.HUGGINGFACE_API_KEY;

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const body: any = { inputs: prompt };
    if (negative_prompt || guidance_scale || seed) {
      body.parameters = {};
      if (negative_prompt) body.parameters.negative_prompt = negative_prompt;
      if (guidance_scale) body.parameters.guidance_scale = guidance_scale;
      if (seed) body.parameters.seed = seed;
    }

    const response = await fetch(
      `https://api-inference.huggingface.co/models/${model}`,
      {
        headers,
        method: "POST",
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      if (response.status === 429) {
        return NextResponse.json({ error: "Hugging Face rate limit reached. Please try again later or use Gemini." }, { status: 429 });
      }
      return NextResponse.json({ error: `Hugging Face API error: ${error}` }, { status: response.status });
    }

    const blob = await response.blob();
    const buffer = await blob.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const mimeType = blob.type || 'image/png';

    return NextResponse.json({ imageUrl: `data:${mimeType};base64,${base64}` });
  } catch (error: any) {
    console.error("Hugging Face Generation Error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate image via Hugging Face" }, { status: 500 });
  }
}
