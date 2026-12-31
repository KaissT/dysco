const { Router } = require('express')
const { ChildModel } = require('../../../models')
const manageAllErrors = require('../../../utils/routes/error-management')
const { getGames } = require('../manager')
const { normalizeGame } = require('../../games/manager')

const router = new Router({ mergeParams: true })
router.get('/', (req, res) => {
  try {
    const games = getGames(ChildModel.getById(req.params.id).history)
    res.status(200).json(games)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.post('/', (req, res) => {
  try {
    const newHistoryArray = req.body
    const normalizedHistory = newHistoryArray.map((game) => normalizeGame(game))
    const updatedChild = ChildModel.update(req.params.id, { history: normalizedHistory })
    res.status(200).json(updatedChild)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

module.exports = router
