Cockpit’s accounting workspace served **800 concurrent users** in production.

## Syncing roughly 30,000 client records
- Read from local `PostgreSQL` snapshots to avoid repeated API calls.
- Fetched missing records without blocking the inbox.
- Used `SKIP LOCKED` so workers could claim jobs without waiting.
- Enforced a **24 requests/second** limit across workers with shared counters.

## Working from the inbox
- Synced mail and calendars in a custom `Next.js` client via Microsoft Graph.
- Displayed Pennylane and HubSpot data beside client emails.
- Added AI tools to draft, proofread and summarize messages in `Tiptap`.
- Integrated `Claude` to run accounting tasks from emails or records.
- Validated data going to and from the assistant with `Zod`.
