import { McpServer } from "@modelcontextprotocol/server";
import { env } from "cloudflare:workers";
import { z } from "zod";

// A deliberately BAD tool, kept only for the comparison in COMPARISON.md.
// It is NOT registered in index.ts, so the model never sees it.
// Compare it with delete_note in notes.ts.
export function registerBadTool(server: McpServer) {
  server.registerTool(
    "manage",
    {
      // No description, no title, no annotations.
      inputSchema: z.object({
        action: z.string(), // any string: "delete", "remove", "del", "DELETE"...
        data: z.any(), // anything at all
      }),
    },
    async ({ action, data }) => {
      if (action === "delete") {
        await env.NOTES.delete("note:" + data); // no check that the note exists
        return { content: [{ type: "text", text: "ok" }] }; // says "ok" even for a wrong id
      }
      throw new Error("failed"); // opaque error, no hint what to do next
    },
  );
}
