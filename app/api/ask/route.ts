// app/api/ask-hf/route.ts
import { NextResponse } from "next/server";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    if (!question) {
      return NextResponse.json(
        { error: "Question is required." },
        { status: 400 }
      );
    }

    // ✅ Pakai nama param yang benar: modelName
    const model = new ChatGoogleGenerativeAI({
      model: "gemini-2.0-flash",
      temperature: 0,
      apiKey: process.env.GEMINI_API_KEY, // create your api key
    });

    const response = await model.invoke(question);
    // ✅ Clean + format ke array paragraf

    let cleaned = "";
    if (typeof response.content === "string") {
      cleaned = response.content

        ?.trim()
        .replace(/^```[a-z]*\n?/, "")
        .replace(/```$/, "")
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/#+ /g, "")
        .replace(/\n{3,}/g, "\n\n");
    }
    // Pecah ke paragraf array
    const paragraphs = cleaned
      ?.split(/\n{2,}/) // dua newline = new paragraph
      .map((p: string) => p.trim())
      .filter(Boolean); // buang empty

    return NextResponse.json({ answer: paragraphs });
  } catch (error: unknown) {
    console.error("[API ERROR]", error);

    const message =
      error instanceof Error ? error.message : "Internal Server Error";

    return NextResponse.json(
      { error: message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
