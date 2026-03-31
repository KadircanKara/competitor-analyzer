import { anthropic } from "@/lib/anthropic";
import { buildAnalysisPrompt } from "@/lib/prompts";
import { ScrapedData } from "@/lib/types";

export const maxDuration = 120;
export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { scrapedData } = (await request.json()) as {
      scrapedData: ScrapedData[];
    };

    if (!scrapedData || scrapedData.length !== 3) {
      return new Response(
        JSON.stringify({ error: "Exactly 3 scraped data items required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const prompt = buildAnalysisPrompt(scrapedData);

    const stream = anthropic.messages.stream({
      model: "claude-sonnet-4-20250514",
      max_tokens: 16384,
      messages: [{ role: "user", content: prompt }],
    });

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(
                new TextEncoder().encode(event.delta.text)
              );
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : "Analysis failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
