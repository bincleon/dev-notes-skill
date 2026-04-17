/// <reference lib="deno.ns" />
/// <reference lib="deno.window" />

export function formatUtcTimestamp(date: Date) {
  const year = String(date.getUTCFullYear());
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hour = String(date.getUTCHours()).padStart(2, "0");
  const minute = String(date.getUTCMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}-${hour}-${minute}`;
}

export function getCurrentUtcTimestamp() {
  const timestamp = formatUtcTimestamp(new Date());
  return {
    timestamp,
    date: timestamp.slice(0, 10),
    timezone: "UTC",
  };
}

if (import.meta.main) {
  const { timestamp, date, timezone } = getCurrentUtcTimestamp();
  console.log(`TIMESTAMP ${timestamp}`);
  console.log(`DATE ${date}`);
  console.log(`TIMEZONE ${timezone}`);
}
