import { chromium, type Browser } from "playwright";
import { ScrapedData } from "./types";

let browser: Browser | null = null;

async function getBrowser(): Promise<Browser> {
  if (!browser || !browser.isConnected()) {
    browser = await chromium.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  }
  return browser;
}

export async function scrapeUrl(url: string): Promise<ScrapedData> {
  let context = null;
  try {
    const b = await getBrowser();
    context = await b.newContext({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    });
    const page = await context.newPage();

    // Use domcontentloaded (fast) then wait a bit for JS to render
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    // Give JS-rendered content time to hydrate
    await page.waitForTimeout(3000);

    // Extract metadata
    const metadata = await page.evaluate(() => {
      const title = document.title || "";
      const descMeta = document.querySelector('meta[name="description"]');
      const description = descMeta
        ? descMeta.getAttribute("content") || ""
        : "";
      return { title, description };
    });

    // Extract page content as structured text
    const markdown = await page.evaluate(() => {
      const lines: string[] = [];

      // Walk through the body and extract meaningful content
      const walk = (node: Element, depth: number = 0) => {
        const tag = node.tagName?.toLowerCase();

        // Skip non-visible / non-content elements
        if (
          ["script", "style", "noscript", "svg", "iframe", "nav"].includes(
            tag
          )
        ) {
          return;
        }

        // Headings
        if (/^h[1-6]$/.test(tag)) {
          const level = parseInt(tag[1]);
          const text = (node as HTMLElement).innerText?.trim();
          if (text) lines.push(`${"#".repeat(level)} ${text}\n`);
          return;
        }

        // Paragraphs
        if (tag === "p") {
          const text = (node as HTMLElement).innerText?.trim();
          if (text) lines.push(`${text}\n`);
          return;
        }

        // List items
        if (tag === "li") {
          const text = (node as HTMLElement).innerText?.trim();
          if (text) lines.push(`- ${text}`);
          return;
        }

        // Links (only top-level, not inside other extracted elements)
        if (tag === "a" && depth === 0) {
          const text = (node as HTMLElement).innerText?.trim();
          const href = node.getAttribute("href");
          if (text && href) lines.push(`[${text}](${href})`);
          return;
        }

        // Table rows
        if (tag === "tr") {
          const cells = Array.from(node.querySelectorAll("th, td"));
          const row = cells
            .map((c) => (c as HTMLElement).innerText?.trim())
            .join(" | ");
          if (row) lines.push(`| ${row} |`);
          return;
        }

        // Recurse into children
        for (const child of Array.from(node.children)) {
          walk(child, depth + 1);
        }
      };

      walk(document.body);
      return lines.join("\n");
    });

    return {
      url,
      markdown,
      metadata: {
        title: metadata.title,
        description: metadata.description || undefined,
        sourceURL: url,
      },
      success: true,
    };
  } catch (err) {
    return {
      url,
      markdown: "",
      metadata: { title: "", sourceURL: url },
      success: false,
      error: err instanceof Error ? err.message : "Scraping failed",
    };
  } finally {
    if (context) {
      await context.close().catch(() => {});
    }
  }
}

// Cleanup on process exit
process.on("exit", () => {
  browser?.close().catch(() => {});
});
