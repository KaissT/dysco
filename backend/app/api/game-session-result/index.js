const { Router } = require('express')
const { GameSessionResultModel } = require('../../models')
const manageAllErrors = require('../../utils/routes/error-management')
const { saveBase64Image } = require('../../utils/image-storage')
const NotFoundError = require('../../utils/errors/not-found-error')

const router = new Router()

router.get('/', (req, res) => {
  try {
    res.status(200).json(GameSessionResultModel.get())
  } catch (error) {
    manageAllErrors(res, error)
  }
})

router.get('/:id', (req, res) => {
  try {
    const gameId = parseInt(req.params.id, 10)
    const result = GameSessionResultModel.get().find((item) => item.gameId === gameId)
    if (!result) {
      throw new NotFoundError(`Cannot get GameSessionResult gameId=${gameId} : not found`)
    }
    res.status(200).json(result)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.post('/', (req, res) => {
  try {
    const {
      cameraPics, movementPicsId, gameId, childId, movementHistory,
    } = req.body
    // Process cameraPics: save each base64 string as a file and get its path
    const cameraPicsPaths = (cameraPics || []).map((base64) => saveBase64Image(base64, 'camera-pics')).filter((path) => path !== null)

    const game = GameSessionResultModel.create({
      cameraPics: cameraPicsPaths,
      movementPicsId: movementPicsId || movementHistory,
      gameId,
      childId,
    })
    res.status(201).json(game)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.put('/:id', (req, res) => {
  try {
    const {
      feedback,
    } = req.body
    const updatedGame = GameSessionResultModel.update(req.params.id, { feedback })
    res.status(200).json(updatedGame)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

module.exports = router
