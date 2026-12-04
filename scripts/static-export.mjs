// Builds a self-contained static copy of the sales page into ./static-out:
// index.html + root files at the top level, every CSS/JS/image under ./assets/ with relative paths.
import { execSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const OUT = "static-out";
const SRC = "static-export";

execSync("vite build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });

// Inside Lovable the client build lands in dist/client; elsewhere (e.g. GitHub Actions) nitro
// writes it to .output/public. Use whichever holds the prerendered page.
const CLIENT = ["dist/client", ".output/public", "dist/public", "dist"].find((dir) => existsSync(join(dir, "index.html")));
if (!CLIENT) throw new Error("Prerendered index.html not found in dist/client or .output/public");

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, "assets"), { recursive: true });

let html = readFileSync(join(CLIENT, "index.html"), "utf8");

// The AI matcher needs a server, so it is left out of the static copy.
html = html.replace(/<section[^>]*data-static-remove[\s\S]*?<\/section>/, "");
// Drop the React runtime: hydration and server functions do not work from a plain file server.
html = html.replace(/<script\b[\s\S]*?<\/script>/g, "");
html = html.replace(/<link[^>]*rel="modulepreload"[^>]*>/g, "");

// Stylesheets -> ./assets/
for (const file of readdirSync(join(CLIENT, "assets"))) {
  if (!file.endsWith(".css")) continue;
  cpSync(join(CLIENT, "assets", file), join(OUT, "assets", file));
  html = html.replaceAll(`/assets/${file}`, `./assets/${file}`);
}

// CDN images -> bundled webp copies in ./assets/
html = html.replace(/\/__l5e\/assets-v1\/[^/"]+\/([\w-]+)\.\w+/g, (_m, name) => {
  const webp = `${name}.webp`;
  if (!existsSync(join(SRC, "images", webp)))
    throw new Error(`Missing static-export/images/${webp}`);
  cpSync(join(SRC, "images", webp), join(OUT, "assets", webp));
  return `./assets/${webp}`;
});

html = html
  .replace('href="/favicon.ico"', 'href="./favicon.ico"')
  .replace("</head>", '<meta property="og:image" content="./og-image.png"/></head>')
  .replace("</body>", '<script src="./assets/static.js" defer></script></body>');

const leftover = html.match(/(?:src|href)="\/(?!\/)[^"]*"/g);
if (leftover) throw new Error(`Absolute paths left in index.html: ${leftover.join(", ")}`);

writeFileSync(join(OUT, "index.html"), html);
cpSync(join(SRC, "static.js"), join(OUT, "assets", "static.js"));
for (const f of ["og-image.png", "placeholder.svg"]) cpSync(join(SRC, f), join(OUT, f));
for (const f of ["favicon.ico", "robots.txt"]) cpSync(join("public", f), join(OUT, f));
writeFileSync(join(OUT, ".nojekyll"), "");
console.log(`Static export ready in ./${OUT}`);
