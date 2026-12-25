/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { homeJsonLd } from "../app/seo";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const response = await handler.fetch(request, env, ctx);
    // Only the homepage contains the complete profile, book and FAQ answers.
    // Keep the graph in its HTML head without injecting FAQPage on other routes.
    if (url.pathname === "/" && response.ok && response.headers.get("content-type")?.startsWith("text/html")) {
      const script = `<script type="application/ld+json" id="kwon-profile-structured-data">${homeJsonLd}</script>`;
      if (typeof HTMLRewriter !== "undefined") {
        return new HTMLRewriter().on("head", { element(head) { head.append(script, { html: true }); } }).transform(response);
      }
      // Node-based regression tests do not provide Cloudflare's HTMLRewriter.
      const html = await response.text();
      const headers = new Headers(response.headers);
      headers.delete("content-length");
      return new Response(html.replace("</head>", script + "</head>"), { status: response.status, headers });
    }
    return response;
  },
};

export default worker;
