Live MCP URL: (add your step 02 URL here, for example https://learn-mcp-step-02.amber-mcp-lab.workers.dev/mcp)

# Step 02 notes: Designing good tools

A notes toolset stored in Cloudflare Workers KV, with four tools:

- `list_notes`: list saved notes (optional `account` filter and `limit`), newest first.
- `get_note`: read one note in full by id.
- `create_note`: save a new note (`title`, `body`, optional `account`).
- `delete_note`: permanently delete one note by id.

Notes are stored in the `NOTES` KV namespace, not in the Worker's memory, because Cloudflare can run many copies of the Worker.

## Design decisions

- Each tool has one job and a description that says when to use it.
- Input schemas have limits (title 100 characters, body 2000, id must be a UUID, limit 1 to 50).
- Every tool returns a short text summary plus structured content.
- Read tools are marked `readOnlyHint`; `delete_note` is marked `destructiveHint`.
- Errors say what to do next (for example, "Call list_notes to see the ids that exist.").
- See `COMPARISON.md` for a bad tool next to the good one.

## Run and deploy

```
cd step-02-tool-design
npm install
npm run typecheck
npx wrangler login
npx wrangler kv namespace create NOTES
npm run deploy
```

(Add what you actually did and anything that was different.)

## Test prompts

(Write the prompts you tried in Claude and ChatGPT and which tool was chosen.)

## Not done

(Write anything you could not do, and why.)

## Reflection

1. What I learned:
2. What was hard and how I got past it:
3. What I will learn next on my own:


1. What I learned: I learned that the model chooses a tool only from its name, description and input schema, so tool design is the interface of an MCP server. I built four notes tools (list_notes, get_note, create_note, delete_note) with clear descriptions, strict input limits, structured output and annotations such as readOnlyHint and destructiveHint. I also learned to keep the server stateless by storing notes in Cloudflare Workers KV instead of the Worker's memory, because Cloudflare can run many copies of the Worker.

2. What was hard and how I got past it: Two things were hard. First, npm run typecheck failed with "spawn UNKNOWN" because Windows Smart App Control blocks workerd.exe. I skipped the local type check, because deploying does not need workerd, and the code was type-checked in another environment. Second, adding the connector in Claude failed with a sign-in registration error, because Claude tried OAuth on a server that has no login. I fixed it by removing the connector and adding it again with Authentication set to "No sign-in".

3. What I will learn next on my own: I want to learn how to add resources and prompts to an MCP server, and when to use them instead of tools. I also want to get the local dev server working so that I can test before I deploy.