import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

// Called for every request, so nothing is shared between requests.
function createServer() {
  const server = new McpServer({ name: "learn-mcp-step-01", version: "0.1.0" });

  server.registerTool(
    "greet",
    {
      description: "Greet a person by name. Use when the user asks to greet or say hello to someone.",
      inputSchema: z.object({
        name: z.string().trim().min(1).describe("Name of the person to greet"),
      }),
    },
    async ({ name }) => ({
      content: [{ type: "text", text: `Hello, ${name}! Welcome to Stockroom.` }],
    }),
  );

  server.registerTool(
    "get_time",
    {
      description: "Get the current date and time, optionally in a given IANA timezone.",
      inputSchema: z.object({
        timezone: z
          .string()
          .optional()
          .describe("IANA timezone such as Asia/Karachi. Defaults to UTC."),
      }),
    },
    async ({ timezone = "UTC" }) => {
      try {
        const time = new Intl.DateTimeFormat("en-US", {
          timeZone: timezone,
          dateStyle: "full",
          timeStyle: "long",
        }).format(new Date());
        return { content: [{ type: "text", text: `${time} (${timezone})` }] };
      } catch (error) {
        if (!(error instanceof RangeError)) throw error;
        return {
          isError: true,
          content: [{ type: "text", text: `Unknown timezone "${timezone}". Use an IANA name such as Asia/Karachi.` }],
        };
      }
    },
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
