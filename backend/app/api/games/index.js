const { Router } = require('express')
const { GameModel } = require('../../models')
const manageAllErrors = require('../../utils/routes/error-management')
const { normalizeGame } = require('./manager')

const router = new Router()

router.get('/', (req, res) => {
  try {
    res.status(200).json(GameModel.get())
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.get('/:id', (req, res) => {
  try {
    res.status(200).json(GameModel.getById(req.params.id))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.post('/', (req, res) => {
  try {
    const game = GameModel.create(normalizeGame({ ...req.body }))
    res.status(201).json(game)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.put('/:id', (req, res) => {
  try {
    res.status(200).json(GameModel.update(req.params.id, normalizeGame({ ...req.body })))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.delete('/:id', (req, res) => {
  try {
    GameModel.delete(req.params.id)
    res.status(204).end()
  } catch (err) {
    manageAllErrors(res, err)
  }
})

module.exports = router
