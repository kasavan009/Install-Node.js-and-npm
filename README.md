# Task 5 – Install Node.js and npm

## What I did
I installed Node.js (which includes npm), checked the versions, and ran two small programs: `src/hello.js` (prints Node and V8 versions) and `src/app.js` (a tiny web server with an input check).

## Versions
- Node.js: `WRITE VERSION (run: node -v)`
- npm: `WRITE VERSION (run: npm -v)`
- OS: `WRITE YOUR OS`

## Steps
1. Opened the official site https://nodejs.org and downloaded the **LTS** version.
2. Installed it with the default options (this also installs npm and adds Node to PATH).
3. Opened a **new** terminal and checked: `node -v` and `npm -v`.
4. Created the project folder and `package.json`: `npm init -y`.
5. Ran the check script: `npm run check` (runs `node src/hello.js`).
6. Started the server: `npm start` (runs `node src/app.js`).
7. Tested in the browser or with curl:
   - `http://localhost:3000/` returns "Node.js server is running!"
   - `http://localhost:3000/greet?name=Arun` returns `{"message":"Hello, Arun!"}`
   - `http://localhost:3000/greet` (no name) returns a **400** error: "Please provide a name"
   - any other path returns a **404** error: "Page not found"

## Screenshots
| What it proves | Screenshot |
|---|---|
| `node -v` and `npm -v` show Node.js and npm are installed | ![versions](screenshots/1-node-npm-version.png) |
| `npm run check` prints Node and V8 info | ![check](screenshots/2-npm-run-check.png) |
| Server running in the terminal | ![server](screenshots/3-server-running.png) |
| Browser showing the greet response and the error message | ![browser](screenshots/4-browser-greet.png) |

## Problems I faced
`WRITE ONE REAL PROBLEM AND HOW YOU FIXED IT, e.g. "node is not recognized" -> I had opened the terminal before installing, so I closed it and opened a new one.`

## What I learned
- Node.js runs JavaScript outside the browser using Chrome's V8 engine.
- npm comes with Node and manages packages; `package.json` lists the project's scripts and packages.
- `npm run <script>` runs the commands I define in `package.json`.
- Node is non-blocking and event-driven, so one server can handle many requests.
- Secrets like keys and passwords go in environment variables or `.env`, never in the repo.

## Run it yourself
```bash
npm run check
npm start
```

## Security note
No passwords or API keys are committed. `node_modules/` and `.env` are in `.gitignore`.
