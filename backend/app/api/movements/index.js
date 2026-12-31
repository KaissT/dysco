const { Router } = require('express')

const { MovementModel, MovementResultModel } = require('../../models')
const { normalizeMovementResult } = require('./manager')

const manageAllErrors = require('../../utils/routes/error-management')

const router = new Router()

// Récup liste des résultats de mouvements
router.get('/results', (req, res) => {
  try {
    res.status(200).json(MovementResultModel.get())
  } catch (err) {
    manageAllErrors(res, err)
  }
})

// Récup un seul résultat de mouvement
router.get('/results/:resultId', (req, res) => {
  try {
    res.status(200).json(MovementResultModel.getById(req.params.resultId))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

// Récup liste des mouvements
router.get('/', (req, res) => {
  try {
    res.status(200).json(MovementModel.get())
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.post('/results', (req, res) => {
  try {
    // Le front-end envoie un tableau de résultats
    const resultsToCreate = req.body;

    if (!Array.isArray(resultsToCreate)) {
      return res.status(400).json({ message: 'Le corps de la requête doit être un tableau de résultats de mouvements.' });
    }

    // Normaliser et créer chaque résultat
    const createdResults = resultsToCreate.map(result => {
      const normalized = normalizeMovementResult(result);
      return MovementResultModel.create(normalized);
    });

    res.status(201).json(createdResults);
  } catch (err) {
    manageAllErrors(res, err);
  }
})

// Update a movement
router.post('/', (req, res) => {
  try {
    const movement = MovementModel.create({ ...req.body })
    res.status(201).json(movement)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

// Récup un seul Mouvement
router.get('/:movementId', (req, res) => {
  try {
    res.status(200).json(MovementModel.getById(req.params.movementId))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

// Supprimer un Mouvement
router.delete('/:movementId', (req, res) => {
  try {
    res.status(200).json(MovementModel.delete(req.params.movementId))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

// Modifier un Mouvement
router.put('/:movementId', (req, res) => {
  try {
    const updateMovement = MovementModel.update(req.params.movementId, { ...req.body })
    res.status(200).json(updateMovement)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

module.exports = router
