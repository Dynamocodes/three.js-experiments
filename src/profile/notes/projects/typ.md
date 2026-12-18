I built Typ as a solo computer science project at the University of Helsinki. The app combines short typing drills with a history of each player’s performance.

## During a session

Choose a 15, 30, 60 or 120 second session. A moving caret follows the randomized words as they scroll. The interface highlights each character as you type and updates your words per minute.

## After a session

I connected account history and performance charts to a `GraphQL` API backed by `MongoDB`. Players can review a session and compare it with previous runs.
