const normalize = (items) => {
  if (!Array.isArray(items)) return items
  return items
    .map((item) => (item && typeof item === 'object' ? item.id : item))
    .filter((value) => value !== undefined && value !== null)
}

const normalizeGame = (payload) => {
  if ('program' in payload) {
    payload.programId = payload.program && typeof payload.program === 'object' ? payload.program.id : payload.program
    delete payload.program
  }
  if ('movementResults' in payload) {
    payload.movementResults = normalize(payload.movementResults)
  }
  return payload
}

module.exports = { normalizeGame }
