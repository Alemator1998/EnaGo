import fs from "node:fs";
import path from "node:path";
const dir = "dist";
const read = (file) => fs.readFileSync(path.join(dir, file), "utf8");
const asURL = (file, type) =>
  "data:" +
  type +
  ";base64," +
  fs.readFileSync(path.join(dir, file)).toString("base64");
const media = {};
for (const name of fs.readdirSync("public", { recursive: true })) {
  if (
    name.endsWith(".wav") ||
    name.endsWith(".png") ||
    name.endsWith(".webp")
  ) {
    media["/" + name.replaceAll("\\", "/")] = asURL(
      name,
      name.endsWith(".wav")
        ? "audio/wav"
        : name.endsWith(".webp")
          ? "image/webp"
          : "image/png",
    );
  }
}
let html = read("index.html");
const src = html.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/);
const css = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
const style = read(css[1]).replace(/url\(["']?([^"')]+)["']?\)/g, (_, name) => {
  if (name.startsWith("#")) return _;
  if (name.endsWith(".woff2"))
    return 'url("' + asURL(name, "font/woff2") + '")';
  return "var(--" + path.basename(name, ".png") + ")";
});
for (const name of ["credits.txt", "words.tsv"])
  media["/" + name] = asURL(name, "text/plain");
const voices = Array.from({ length: 100 }, (_, i) =>
  JSON.parse(read("audio/" + i + ".json")),
);
const setup =
  "window.tikoVoice=" +
  JSON.stringify(voices) +
  ";\n" +
  "window.tikoMedia=" +
  JSON.stringify(media) +
  '; for(const [file,url] of Object.entries(window.tikoMedia)){const bytes=Uint8Array.from(atob(url.split(",")[1]),c=>c.charCodeAt(0)); const src=URL.createObjectURL(new Blob([bytes],{type:url.slice(5,url.indexOf(";"))}));window.tikoMedia[file]=src;if(file.endsWith(".png"))document.documentElement.style.setProperty("--"+file.slice(1,-4),"url("+src+")")}\n';
html = html
  .replace(/<link rel="(?:icon|preload)"[^>]*>/g, "")
  .replace(css[0], () => "<style>" + style + "</style>")
  .replace(
    src[0],
    () =>
      '<script type="module">' +
      setup +
      read(src[1]).replace(/<\/script/gi, "<\\/script") +
      "</script>",
  );
fs.writeFileSync("EnaGo.html", html);
