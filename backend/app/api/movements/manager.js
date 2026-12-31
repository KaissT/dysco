const normalizeMovementResult = (result) => {
  const normalized = { ...result };
  if (normalized.movement && typeof normalized.movement === 'object') {
    normalized.movementId = normalized.movement.id;
    delete normalized.movement;
  }
  return normalized;
};

module.exports = { normalizeMovementResult };

