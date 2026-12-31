const { GameModel } = require('../../models')
const { DisorderModel } = require('../../models')
const logger = require('../../utils/logger')

const normalizeDisorders = (disorders) => {
  if (!Array.isArray(disorders)) return disorders
  const normalized = []
  for (const item of disorders) {
    const value = item && typeof item === 'object' ? item.id : item
    if (value !== undefined && value !== null) {
      normalized.push(value)
    }
  }

  return normalized
}
const normalizePrograms = (programs) => {
  if (!Array.isArray(programs)) return programs
  const normalized = []
  for (const item of programs) {
    const value = item && typeof item === 'object' ? item.id : item
    if (value !== undefined && value !== null) {
      normalized.push(value)
    }
  }

  return normalized
}

const getGames = (ids) => {
  if (!Array.isArray(ids)) return ids
  const games = []
  for (const id of ids) {
    try {
      const game = GameModel.getById(id)
      if (game != null) {
        games.push(game)
      }
    } catch (err) {
      logger.info(`Game id=${id} n'existe pas`)
    }
  }
  return games
}
const getDisorders = (ids) => {
  if (!Array.isArray(ids)) return ids
  const disorders = []
  for (const id of ids) {
    try {
      const disorder = DisorderModel.getById(id)
      if (disorder != null) {
        disorders.push(disorder)
      }
    } catch (err) {
      logger.info(`Trouble id=${id} n'existe pas`)
    }
  }
  return disorders
}

module.exports = {
  normalizeDisorders,
  getGames,
  getDisorders,
  normalizePrograms,
}
