import { register } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

const code = `
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = ${JSON.stringify(process.cwd())};

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const rel = specifier.slice(2);
    for (const ext of ["", ".ts", ".tsx", "/index.ts"]) {
      const candidate = path.resolve(root, "src", rel + ext);
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return nextResolve(pathToFileURL(candidate).href, context);
      }
    }
  }
  if (specifier.startsWith(".") && context.parentURL?.startsWith("file:")) {
    const parentDir = path.dirname(new URL(context.parentURL).pathname.replace(/^\\/([A-Za-z]:)/, "$1"));
    for (const ext of ["", ".ts", ".tsx", "/index.ts"]) {
      const candidate = path.resolve(parentDir, specifier + ext);
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return nextResolve(pathToFileURL(candidate).href, context);
      }
    }
  }
  return nextResolve(specifier, context);
}
`;

register("data:text/javascript," + encodeURIComponent(code));
