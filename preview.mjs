import fs from "node:fs";
import { build } from "esbuild";
import postcss from "postcss";
import tw from "tailwindcss";
const data = (f, t) =>
  "data:" + t + ";base64," + fs.readFileSync(f).toString("base64");
const assets = Object.fromEntries(
  fs
    .readdirSync("public")
    .map((f) => [f.split(".")[0], data("public/" + f, "image/webp")]),
);
let css = (
  await postcss([tw]).process(fs.readFileSync("app/style.css", "utf8"), {
    from: "app/style.css",
  })
).css;
for (const [family, file, w] of [
  ["Anton", "anton", 400],
  ["DM Sans", "dm-sans", 500],
])
  css +=
    '@font-face{font-family:"' +
    family +
    '";font-weight:' +
    w +
    ";src:url(" +
    data(
      "node_modules/@fontsource/" +
        file +
        "/files/" +
        file +
        "-latin-" +
        w +
        "-normal.woff2",
      "font/woff2",
    ) +
    ")}";
const js = (
  await build({
    stdin: {
      contents:
        'import Site from "./app/Site"; import {createRoot} from "react-dom/client";createRoot(document.getElementById("site")).render(<Site assets={' +
        JSON.stringify(assets) +
        "}/>)",
      loader: "tsx",
      resolveDir: process.cwd(),
    },
    bundle: true,
    jsx: "automatic",
    minify: true,
    write: false,
  })
).outputFiles[0].text;
fs.writeFileSync(
  "RickeySullivanGolf.html",
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rickey Sullivan</title><style>' +
    css +
    '</style><body><div id="site"></div><script>' +
    js.replaceAll("</script", "<\\/script") +
    "</script></body></html>",
);
