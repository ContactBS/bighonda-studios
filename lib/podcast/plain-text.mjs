import { Parser } from "htmlparser2";

const skipped = new Set(["script", "style", "noscript"]);
const blocks = new Set(["p", "div", "section", "article", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "blockquote"]);

function safeLink(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.toString() : "";
  } catch {
    return "";
  }
}

export function plainText(html) {
  const chunks = [];
  const links = [];
  let skipDepth = 0;
  const parser = new Parser({
    onopentag(name, attributes) {
      if (skipped.has(name)) { skipDepth += 1; return; }
      if (skipDepth) return;
      if (name === "br") chunks.push("\n");
      if (name === "li") chunks.push("\n- ");
      if (name === "a") links.push({ href: safeLink(attributes.href || ""), start: chunks.length });
    },
    ontext(value) { if (!skipDepth) chunks.push(value.replace(/\s+/g, " ")); },
    onclosetag(name) {
      if (skipped.has(name)) { skipDepth = Math.max(0, skipDepth - 1); return; }
      if (skipDepth) return;
      if (name === "a") {
        const link = links.pop();
        if (link?.href && chunks.slice(link.start).join("").trim() !== link.href) chunks.push(` (${link.href})`);
      }
      if (name === "li") chunks.push("\n");
      if (blocks.has(name)) chunks.push("\n\n");
    }
  }, { decodeEntities: true });
  parser.end(html);
  return chunks.join("").replace(/[ \t]*\n[ \t]*/g, "\n").replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
