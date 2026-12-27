/** Parse DD/MM/YYYY from post frontmatter for sorting. */
export function parsePostDateRaw(dateStr) {
  const str = String(dateStr).trim();
  const dmy = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (dmy) {
    const [, day, month, year] = dmy;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  const parsed = new Date(str);
  return Number.isNaN(parsed.getTime()) ? new Date(0) : parsed;
}

/**
 * ISO timestamp (midnight UTC) for a frontmatter date, or undefined when it
 * cannot be parsed. Same result on the server and in any visitor's time zone.
 */
export function postDateIso(dateStr) {
  if (!dateStr) return undefined;
  const date = parsePostDateRaw(dateStr);
  if (date.getTime() === 0) return undefined;
  return new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  ).toISOString();
}

export function sortPosts(posts) {
  return [...posts].sort((a, b) => {
    const dateA = parsePostDateRaw(a.post.metadata.dateRaw ?? a.post.metadata.date);
    const dateB = parsePostDateRaw(b.post.metadata.dateRaw ?? b.post.metadata.date);
    if (dateB - dateA !== 0) return dateB - dateA;
    const orderA = a.post.metadata.seriesOrder ?? 0;
    const orderB = b.post.metadata.seriesOrder ?? 0;
    return orderA - orderB;
  });
}
