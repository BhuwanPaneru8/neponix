/** Returns the first row of a query that must produce one (e.g. INSERT … RETURNING). */
export function firstOrThrow<T>(rows: T[]): T {
  const [row] = rows;
  if (row === undefined) throw new Error("expected a row but the query returned none");
  return row;
}
