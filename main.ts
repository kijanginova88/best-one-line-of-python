import { mkdirSync, writeFileSync } from "node:fs";

// One line of Python that turns the current folder into a website
// and opens it in the browser. Paste it into a terminal and the
// folder you are standing in is live at http://localhost:8000.
const line =
  "import webbrowser,http.server;webbrowser.open('http://localhost:8000');http.server.HTTPServer(('0.0.0.0',8000),http.server.SimpleHTTPRequestHandler).serve_forever()";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
