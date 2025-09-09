export const clamp = (s, n = 80) => (s?.length > n ? s.slice(0, n) + "…" : s || "");
export const todayISO = () => new Date().toISOString().slice(0, 10);
