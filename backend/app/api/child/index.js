const { Router } = require('express')
const { ChildModel, GameModel, MovementResultModel } = require('../../models')
const manageAllErrors = require('../../utils/routes/error-management')
const PlayedGamesRouter = require('./playedgames')
const { normalizeDisorders, getDisorders, normalizePrograms } = require('./manager')

const router = new Router()
router.use('/:id/playedGames', PlayedGamesRouter)

router.get('/', (req, res) => {
  try {
    let childs = ChildModel.get()
    const { pseudo } = req.query
    const fName = req.query.firstName
    if (pseudo != null) {
      childs = childs.filter((child) => child.pseudo === pseudo)
    }
    if (fName != null) {
      childs = childs.filter((child) => child.firstName === fName)
    }
    res.status(200).json(childs)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.get('/:id', (req, res) => {
  try {
    console.log('get child by id Backend', req.params.id)
    res.status(200).json(ChildModel.getById(req.params.id))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.get('/:id/disorders', (req, res) => {
  try {
    const disorders = getDisorders(ChildModel.getById(req.params.id).disorders)
    res.status(200).json(disorders)
  } catch (err) {
    manageAllErrors(res, err)
  }
})
router.get('/:id/photo', (req, res) => {
  try {
    res.status(200).json(ChildModel.getById(req.params.id).photo)
  } catch (err) {
    manageAllErrors(res, err)
  }
})
router.get('/:id/time', (req, res) => {
  try {
    res.status(200).json(ChildModel.getById(req.params.id).timePerExercice)
  } catch (err) {
    manageAllErrors(res, err)
  }
})


router.post('/', (req, res) => {
  try {
    const payload = { ...req.body }
    if ('disorders' in payload) {
      payload.disorders = normalizeDisorders(payload.disorders)
    }
    if ('programs' in payload) {
      payload.programs = normalizePrograms(payload.programs)
    }
    const child = ChildModel.create(payload)
    res.status(201).json(child)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.put('/:id', (req, res) => {
  try {
    const payload = { ...req.body }
    if ('disorders' in payload) {
      payload.disorders = normalizeDisorders(payload.disorders)
    }
    if ('programs' in payload) {
      payload.programs = normalizePrograms(payload.programs)
    }
    res.status(200).json(ChildModel.update(req.params.id, payload))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.delete('/:id', (req, res) => {
  try {
    const child = ChildModel.getById(req.params.id);
    (child.history ?? []).forEach(gameId => {
      try {
        const game = GameModel.getById(gameId);
        (game.movementResults ?? []).forEach(resultId => {
          try { MovementResultModel.delete(resultId) } catch (_) {}
        });
        GameModel.delete(gameId);
      } catch (_) {}
    });
    ChildModel.delete(req.params.id);
    res.status(204).end();
  } catch (err) {
    manageAllErrors(res, err);
  }
})


module.exports = router
