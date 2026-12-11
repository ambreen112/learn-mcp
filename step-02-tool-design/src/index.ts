import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { registerNotesTools } from "./notes";

// Called for every request, so nothing is shared between requests.
function createServer() {
  const server = new McpServer({ name: "learn-mcp-step-02", version: "0.2.0" });
  registerNotesTools(server);
  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
