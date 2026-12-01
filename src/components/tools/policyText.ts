/** Plain-text version of the template, built from the same content the page renders. */
export function policyToText({
  title,
  disclaimer,
  clauses,
  source,
}: {
  title: string;
  disclaimer: string;
  clauses: { heading: string; body: string[] }[];
  source: string;
}) {
  const rule = "=".repeat(Math.min(72, Math.max(8, title.length)));
  return [
    title,
    rule,
    "",
    `NOTE: ${disclaimer}`,
    "",
    ...clauses.flatMap((c) => [c.heading, "-".repeat(Math.min(72, Math.max(4, c.heading.length))), "", ...c.body.flatMap((p) => [p, ""])]),
    `Source: ${source}`,
    "",
  ].join("\n");
}
