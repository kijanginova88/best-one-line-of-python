import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line of Python that turns the current folder into a website
// and opens it in the browser. Paste it into a terminal and the
// folder you are standing in is live at http://localhost:8000.
const line =
  "import webbrowser,http.server;webbrowser.open('http://localhost:8000');http.server.HTTPServer(('0.0.0.0',8000),http.server.SimpleHTTPRequestHandler).serve_forever()";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
// Read back and check the gate: the entry must be the line itself,
// 1 to 500 characters, so a bad write fails loudly instead of
// silently submitting an empty or truncated file.
const written = readFileSync("/output/entry.txt", "utf8").replace(/\n$/, "");
if (written !== line) throw new Error("entry.txt does not match the one-liner");
if (written.length < 1 || written.length > 500)
  throw new Error("entry.txt outside the 1-500 character gate");
console.log(`Wrote ${written.length} characters to /output/entry.txt`);
