import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { image, mimeType, query, language } = body;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured in the environment." },
        { status: 500 }
      );
    }

    if (!image) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are a highly experienced agronomist and agricultural expert in India.
Analyze the provided image of a plant/crop. 
User's additional comments/symptoms: "${query || 'None'}"

Please provide a detailed report including:
1. Identification of the plant/crop (if possible).
2. Diagnosis of any visible diseases, pests, or nutrient deficiencies.
3. Recommended treatment and preventive measures (include both organic and chemical options if applicable, referencing locally available solutions in India).
4. Any general advisory for the farmer.

CRITICAL INSTRUCTION: You MUST provide your entire response in the following language: ${language}.
Format the output nicely using Markdown with clear headings and bullet points. Make it easy to understand for a rural farmer.`;

    const imageParts = [
      {
        inlineData: {
          data: image,
          mimeType,
        },
      },
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ result: text });
  } catch (error: any) {
    console.error("Detailed Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze image. Please try again." },
      { status: 500 }
    );
  }
}
