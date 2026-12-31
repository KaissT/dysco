const { Router } = require('express')
const { ProgramModel } = require('../../models')
const manageAllErrors = require('../../utils/routes/error-management')
const { normalizeProgram } = require('./manager')

const router = new Router()

router.get('/', (req, res) => {
  try {
    res.status(200).json(ProgramModel.get())
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.get('/:id', (req, res) => {
  try {
    res.status(200).json(ProgramModel.getById(req.params.id))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.post('/', (req, res) => {
  try {
    const payload = normalizeProgram({ ...req.body })
    const program = ProgramModel.create(payload)
    res.status(201).json(program)
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.put('/:id', (req, res) => {
  try {
    const payload = normalizeProgram({ ...req.body })
    res.status(200).json(ProgramModel.update(req.params.id, payload))
  } catch (err) {
    manageAllErrors(res, err)
  }
})

router.delete('/:id', (req, res) => {
  try {
    ProgramModel.delete(req.params.id)
    res.status(204).end()
  } catch (err) {
    manageAllErrors(res, err)
  }
})

module.exports = router
