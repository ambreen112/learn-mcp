# Bad tool design vs good tool design

The bad version is `manage` in `src/bad-design.ts` (not registered, so the model never sees it).
The good version is `delete_note` in `src/notes.ts`.

| | Bad: `manage` | Good: `delete_note` |
| --- | --- | --- |
| Name | `manage` says nothing about what it does | `delete_note` says the verb and the object |
| Description | None, so the model has to guess | Says when to use it, that it cannot be undone, and to call `list_notes` first if you only have a title |
| Input schema | `action: string` and `data: any` accept anything, even `"remove"` or `"DELETE"` | `id` must be a UUID, so a wrong value fails before it runs |
| Granularity | One tool that does many jobs, chosen by a string | One tool, one job |
| Annotations | None, so the host cannot tell it deletes data | `destructiveHint: true` and `idempotentHint: true`, so hosts can ask for confirmation |
| Output | `"ok"` text only | Short text plus structured `{ deleted, id }` |
| Errors | `throw new Error("failed")` tells the model nothing | `No note with id ... Call list_notes to see the ids that exist.` tells it what to do next |
| Wrong id | Says `ok` even though nothing was deleted | Returns an error, so the model does not tell the user it worked |

## Why the good version gets called correctly more often

The model never reads the code. It picks a tool from its name, description and schema only. With `manage`, it has to guess what the tool does and what to put in `action` and `data`, so it will sometimes call it with a wrong action or a wrong value, and it cannot recover from `failed`. With `delete_note`, the name and description match the user's request ("delete that note"), the schema blocks bad input, and the error message tells the model how to fix a wrong call.
