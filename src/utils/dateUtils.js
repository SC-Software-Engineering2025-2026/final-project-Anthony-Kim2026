export function findDateOverlap(ranges) {
  if (!ranges || ranges.length === 0) return null

  const valid = ranges.filter((r) => r && r.start && r.end)
  if (valid.length === 0) return null

  const starts = valid.map((r) => new Date(r.start))
  const ends = valid.map((r) => new Date(r.end))

  const maxStart = new Date(Math.max(...starts.map((d) => d.getTime())))
  const minEnd = new Date(Math.min(...ends.map((d) => d.getTime())))

  if (maxStart <= minEnd) {
    const toISO = (d) => d.toISOString().slice(0, 10)
    return { start: toISO(maxStart), end: toISO(minEnd) }
  }

  return null
}

export function calculateTotalBudget(members) {
  if (!members || members.length === 0) return 0
  return members.reduce((s, m) => s + (Number(m.budget) || 0), 0)
}
