export function pagination(page = 1, limit = 20) {
  const p = Math.max(Number(page), 1),
    l = Math.min(Math.max(Number(limit), 1), 100);
  return { page: p, limit: l, skip: (p - 1) * l };
}
