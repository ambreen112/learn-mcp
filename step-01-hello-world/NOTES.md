Live MCP URL: https://learn-mcp-step-01.amber-mcp-lab.workers.dev/mcp

# Step 01 notes: Hello World MCP server

A minimal remote MCP server on Cloudflare Workers, with two tools:

- `greet`: takes a required `name` and returns a greeting.
- `get_time`: takes an optional IANA `timezone` and returns the current time.

The Worker is named `learn-mcp-step-01`. It uses Cloudflare's stateless `createMcpHandler`. The handler calls `createServer()` on every request, so a new `McpServer` is built each time and nothing is kept between requests.

## Run locally

```
cd step-01-hello-world
npm install
npm run typecheck
npm run dev
```

The server is then at `http://localhost:8787/mcp`. You can test it with the MCP Inspector (`npx @modelcontextprotocol/inspector`, transport Streamable HTTP).

Note: on my Windows laptop, Smart App Control blocked `workerd.exe`, so `npm run dev` did not start. I tested the deployed server instead.

## Deploy

```
npx wrangler login
npm run deploy
```

## Test

- Deployed server: called `greet` with `curl.exe` and got `Hello, Ali! Welcome to Stockroom.`
- Claude: added as a custom connector and called `greet` (see `claude.png`).
- ChatGPT: see `chatgpt.png`.

## Not done

- The Vitest test that sends 20 concurrent `greet` calls (README prompt 5) was not run, because it needs the local `workerd` runtime that Smart App Control blocked.

## Reflection

1. What I learned: I learned how to build a remote MCP server and deploy it to Cloudflare Workers. I also learned that the server is stateless: it builds a new server for every request instead of keeping anything in memory between requests.

2. What was hard and how I got past it: Two things were hard. First, Windows Smart App Control blocked workerd.exe, so npm run dev would not start. I got past it by deploying to Cloudflare and testing the live server instead. Second, PowerShell broke the JSON I sent with curl, giving a "Parse error". I fixed it by saving the JSON in a file and sending it with --data-binary.

3. What I will learn next on my own: I want to learn how to design better tools, with clear descriptions and input schemas, so the model chooses the right tool and uses it correctly.
