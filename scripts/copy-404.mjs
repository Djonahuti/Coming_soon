import { copyFileSync, existsSync } from "node:fs";

if (!existsSync("dist/index.html")) {
  console.error("dist/index.html not found. Run vite build first.");
  process.exit(1);
}

copyFileSync("dist/index.html", "dist/404.html");
console.log("Created dist/404.html from index.html");
