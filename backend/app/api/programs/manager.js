const normalize = (items) => {
  if (!Array.isArray(items)) return items
  return items
    .map((item) => (item && typeof item === 'object' ? item.id : item))
    .filter((value) => value !== undefined && value !== null)
}

const normalizeProgram = (payload) => {
  if ('targets' in payload) {
    payload.targets = normalize(payload.targets)
  }
  if ('movements' in payload) {
    payload.movements = normalize(payload.movements)
  }
  return payload
}

module.exports = { normalizeProgram }
