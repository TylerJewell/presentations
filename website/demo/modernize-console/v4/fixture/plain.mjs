// The console shows transcript and list text as it is written, so markdown marks are taken out of it.
const stop = (s) => (/[.!?:,;]$/.test(s) ? s : `${s}.`);
export function plain(text) {
  return String(text ?? "").split("\n").flatMap((line) => {
    if (/^\s*```/.test(line) || /^\s*\|?[\s:|]*-{3,}[\s:|-]*$/.test(line) || /^\s*(-{3,}|\*{3,})\s*$/.test(line)) return [];
    const row = /^\s*\|(.*)\|\s*$/.exec(line);
    let l = row ? stop(row[1].split("|").map((c) => c.trim()).filter(Boolean).join(", ")) : line;
    const block = /^\s*(#{1,6}\s+|[-*+]\s+(\[[ xX]\]\s+)?|>\s?)/;
    if (!row && block.test(l)) l = stop(l.replace(block, "").trim());
    return [l.replace(/```[a-z]*/g, "").replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, "$1").replace(/\*\*/g, "").replace(/`/g, "")
      .replace(/(^|[\s(])\*(?=\S)([^*\n]+?)\*(?=[\s).,;:!?]|$)/g, "$1$2").replace(/(^|\s)#{2,6}\s+/g, "$1")];
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
/** A tool row's one-line result. */
export function summaryOf(summary) {
  const s = plain(String(summary ?? "").replace(/^\s*\d+\s+(?=#)/, "").replace(/^\s*#+\s*/, ""));
  return s === "" || /^[\[{<(]?$/.test(s) || /^[{\[<]/.test(s) ? "done" : s;
}
