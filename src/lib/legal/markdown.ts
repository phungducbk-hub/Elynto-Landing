/**
 * Just enough Markdown to show the CEO's legal and pricing texts word for word, without a Markdown library
 * (LEGAL-PAGES directive §0): front matter, "#"/"##" headings, paragraphs, "- " lists and pipe tables.
 * Inline **bold**, *italic*, `code` and [links](/path) are rendered by <Inline> (src/components/legal/Inline.tsx).
 */

export type Block =
  | { type: "h1"; text: string }
  | { type: "h2"; text: string }
  | { type: "p"; lines: string[] }
  | { type: "ul"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] };

export function splitFrontMatter(source: string): { meta: Record<string, string>; body: string } {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { meta: {}, body: source };
  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(":");
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  return { meta, body: source.slice(match[0].length) };
}

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());

export function parseBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  const lines = body.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3).trim() });
    } else if (line.startsWith("# ")) {
      blocks.push({ type: "h1", text: line.slice(2).trim() });
    } else if (line.trimStart().startsWith("|")) {
      const header = cells(line);
      const rows: string[][] = [];
      // Skip the |---| separator row.
      for (i += 2; i < lines.length && lines[i].trimStart().startsWith("|"); i++) rows.push(cells(lines[i]));
      i--;
      blocks.push({ type: "table", header, rows });
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      for (; i < lines.length && lines[i].startsWith("- "); i++) items.push(lines[i].slice(2).trim());
      i--;
      blocks.push({ type: "ul", items });
    } else {
      const paragraph: string[] = [];
      for (; i < lines.length && lines[i].trim() && !/^(#{1,2} |- |\s*\|)/.test(lines[i]); i++) paragraph.push(lines[i].trim());
      i--;
      blocks.push({ type: "p", lines: paragraph });
    }
  }
  return blocks;
}

/** The words of an inline Markdown string, without its markers: for meta descriptions. */
export function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}
