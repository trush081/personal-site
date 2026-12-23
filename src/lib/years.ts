// Full years between a YYYY-MM-DD date and now, in UTC.
export const yearsSince = (date: string, now = new Date()): number => {
  const start = new Date(`${date}T00:00:00Z`);
  const years = now.getUTCFullYear() - start.getUTCFullYear();
  const anniversary = new Date(start);
  anniversary.setUTCFullYear(now.getUTCFullYear());
  return now < anniversary ? years - 1 : years;
};

export const isDate = (text: string) => (
  /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(`${text}T00:00:00Z`))
);
