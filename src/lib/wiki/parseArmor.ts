/**
 * Parser for the {{Armor art infobox}} template (case varies: "Armor art
 * infobox" / "armor art infobox"), used by every profession armor art page on
 * the wiki ("Warrior Ascalon armor", "Monk Elite Sunspear armor", "Warrior
 * Heavy Breastplate", ...). Overview pages ("Warrior armor", "Warrior helms")
 * have no such infobox and are skipped. Field names confirmed against live
 * wiki pages.
 */
import { cleanWikiMarkup } from "@/lib/wiki/parseSkill";

export interface ParsedArmor {
  name: string;
  campaign: string | null;
  profession: string | null;
  /** Elite or other prestige armor art - nudges the popularity score like elite skills. */
  isElite: boolean;
}

function extractInfobox(wikitext: string): string | null {
  const match = /\{\{[Aa]rmor\s+art\s+infobox/.exec(wikitext);
  if (!match) return null;

  const start = match.index;
  let depth = 0;
  let i = start;
  while (i < wikitext.length) {
    if (wikitext.slice(i, i + 2) === "{{") {
      depth += 1;
      i += 2;
    } else if (wikitext.slice(i, i + 2) === "}}") {
      depth -= 1;
      if (depth === 0) return wikitext.slice(start, i + 2);
      i += 2;
    } else {
      i += 1;
    }
  }
  return null;
}

function parseFields(infobox: string): Record<string, string> {
  let inner = infobox.replace(/^\{\{[Aa]rmor\s+art\s+infobox\s*/, "");
  inner = inner.replace(/\}\}\s*$/, "");

  const fields: Record<string, string> = {};
  for (const rawPart of inner.split(/\n\s*\|/)) {
    const part = rawPart.trim().replace(/^\|/, "").trim();
    if (!part.includes("=")) continue;
    const idx = part.indexOf("=");
    const key = part.slice(0, idx).trim().toLowerCase();
    const value = part.slice(idx + 1).replace(/<!--[\s\S]*?-->/g, "").trim();
    if (key && value) fields[key] = value;
  }
  return fields;
}

/** Parse wikitext into an armor record. Returns null if there's no Armor art infobox. */
export function parseArmor(wikitext: string, pageTitle: string): ParsedArmor | null {
  const infobox = extractInfobox(wikitext);
  if (!infobox) return null;

  const fields = parseFields(infobox);

  return {
    name: pageTitle,
    campaign: fields.campaign ? cleanWikiMarkup(fields.campaign) || null : null,
    profession: fields.profession ? cleanWikiMarkup(fields.profession) || null : null,
    isElite: /\bElite\b/.test(pageTitle) || /\[\[Category:Prestige armor/i.test(wikitext),
  };
}
