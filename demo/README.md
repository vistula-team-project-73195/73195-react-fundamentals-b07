# Task board demo
This companion to B07 follows a task from a controlled form into SQLite and back into a keyed React list. The board starts empty.

## Run locally
Install Node.js 22.12 or newer and Python 3.9 or newer. From the repository root, open two terminals.

**Terminal 1 — API**
```sh
cd demo
python3 server.py
```
On Windows, use `py -3 server.py`. The API listens on port 8000 and creates `tasks.sqlite3` in this folder.

**Terminal 2 — frontend**
```sh
cd demo
npm ci
npm run dev
```
Open http://127.0.0.1:5173/tasks. Vite forwards requests beginning with `/api` to the local API. To check the frontend build, run `npm run build`.

## Try the presentation example
1. Add **Check the slides**. The open count increases by one.
2. Select **Complete**, then filter by **Open**. The row disappears from that filter. Select **All** to see it again.
3. Open the title and refresh its detail page. The saved record appears at the same address.
4. Open an unused ID such as `/tasks/999999` to see the missing-record state.
5. Stop the API and reload the task board. Restart the API and select **Retry** to recover the saved list.

## Code map
| Presentation concept | Implementation |
|---|---|
| Props, list keys and shared state | TaskPage, TaskList and TaskItem in [src.jsx](src.jsx) |
| Controlled inputs, validation and pending saves | TaskForm in [src.jsx](src.jsx) |
| List and detail routing | DetailRoute and Routes in [src.jsx](src.jsx) |
| Fetch, error states and cleanup | request and useTaskData in [src.jsx](src.jsx) |
| Persistent create, list, detail and completion updates | [server.py](server.py) |

## API examples
Run these in a shell with curl. Replace `1` with the ID returned by the create request.
```sh
curl -X POST http://127.0.0.1:8000/api/tasks -H 'Content-Type: application/json' -d '{"title":"Check the slides"}'
curl http://127.0.0.1:8000/api/tasks
curl http://127.0.0.1:8000/api/tasks/1
curl -X PATCH http://127.0.0.1:8000/api/tasks/1 -H 'Content-Type: application/json' -d '{"done":true}'
```
