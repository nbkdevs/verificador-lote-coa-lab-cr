import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { evaluarCoa } from "./core.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8080);
http.createServer((req, res) => {
  if (req.url === "/api/salud") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ ok: true, servicio: "verificador-lote-coa-lab-cr" }));
  }
  if (req.url === "/api/validar" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => { body += c; });
    req.on("end", () => {
      try {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(evaluarCoa(JSON.parse(body || "{}"))));
      } catch (e) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: String(e.message || e) }));
      }
    });
    return;
  }
  const file = req.url === "/core.js" ? "core.js" : "index.html";
  res.writeHead(200, { "Content-Type": file.endsWith(".js") ? "text/javascript; charset=utf-8" : "text/html; charset=utf-8" });
  fs.createReadStream(path.join(__dirname, file)).pipe(res);
}).listen(PORT, "0.0.0.0", () => console.log("COA server listening on", PORT));
