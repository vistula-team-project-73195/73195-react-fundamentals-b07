# B07 · React Fundamentals
Vistula University — Team Project – IT

Bhishma Pratap Singh Parihar (73195) and Kardelen Su Kurt (72564).

## Materials
- Editable PowerPoint with the complete spoken script: [React Fundamentals](React_Fundamentals_73195_72564.pptx)
- Course GitHub repository: https://github.com/vistula-team-project-73195/73195-react-fundamentals-b07
- YouTube recording: https://youtu.be/vQ4tF3KWGGA
- Direct PowerPoint URL for Platon: https://github.com/vistula-team-project-73195/73195-react-fundamentals-b07/blob/main/React_Fundamentals_73195_72564.pptx

## Companion code
[Run the React task board](demo/README.md) to create a task, change its completion status, filter the list and reload its detail page. The local demo uses a React frontend and a Python/SQLite API.

## Individual contributions
- **Bhishma Pratap Singh Parihar (73195)** — I prepared the task-manager examples for components, props, and state updates, and organized the presentation materials in GitHub.
- **Kardelen Su Kurt (72564)** — I prepared the examples for forms, routing, and fetching tasks, including how the interface handles loading and errors.

## Learning objectives
Trace a task from form input to persistent storage. Explain component boundaries, props, state ownership and immutable updates. Read a dynamic route and identify loading, error, empty and populated views. Diagnose inconsistent state and stale network responses.

## Recording outline
The presentation uses an original, theoretical task-manager example and AI-generated narration. The code fragments illustrate individual concepts.

```text
00:00  React Fundamentals
01:15  A task moves through three places
02:33  Draw the component tree
04:01  JSX describes the next view
05:24  Props carry information down
06:43  State belongs where readers meet
08:02  A render sees a snapshot
09:24  Change one record immutably
10:52  List identity survives a reorder
12:12  A controlled input follows state
13:29  Validate at the submission boundary
14:53  A route gives a task an address
16:14  A deep link starts cold
17:41  Fetch has two checks
19:07  An effect synchronizes with an external system
20:36  Four visible list states
21:57  A successful write returns an identity
23:27  A filter is a view of the collection
24:54  Practice 1 · Predict the next render
26:11  Two replacements and two updates
27:33  Practice 2 · Find the wrong owner
28:55  One owner, one persistence decision
30:13  Practice 3 · Follow the slower response
31:40  Only the active read can publish
33:01  Practice 4 · Diagnose an empty list
34:25  Choose actions that match the evidence
35:50  Practice 5 · Inspect a failed create
37:19  A missing confirmation leaves uncertainty
38:45  Trace the entire feature
40:13  Where to check the details
```

## Sources
- [Thinking in React](https://react.dev/learn/thinking-in-react)
- [State as a snapshot](https://react.dev/learn/state-as-a-snapshot)
- [Queueing state updates](https://react.dev/learn/queueing-a-series-of-state-updates)
- [Rendering lists](https://react.dev/learn/rendering-lists)
- [React useEffect](https://react.dev/reference/react/useEffect)
- [React Router declarative routing](https://reactrouter.com/start/declarative/routing)
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Vistula assessment requirements](https://vistula.devlabs.pl/grading/)

All teaching diagrams and example scenarios were prepared for this presentation.
