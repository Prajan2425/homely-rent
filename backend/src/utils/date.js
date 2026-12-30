// "Today" in Nepal (UTC+05:45) as YYYY-MM-DD
export const todayNepal = (now = Date.now()) => new Date(now + 345 * 60 * 1000).toISOString().slice(0, 10);
