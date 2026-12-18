I built a web mail client for accountants. It brings the inbox, calendar and client records together with Pennylane and HubSpot in one `Next.js` workspace.

## Working from the inbox

An accountant can start with a client email and use the same workspace to consult the client record and connected accounting tools. The message and the client record are both starting points for the assistant.

## Accounting tasks on demand

I integrated the `Claude API` so users can ask the assistant to run accounting tasks in context. I used `Zod` to validate the data exchanged between the assistant and the application.
