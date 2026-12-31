const { Router } = require('express')
const { DisorderModel } = require('../../models')
const manageAllErrors = require('../../utils/routes/error-management')

const router = new Router();

router.get('/', (req, res) => {
    try {
        res.status(200).json(DisorderModel.get())
    } catch (err) {
        manageAllErrors(res, err)
    }
})

router.get('/:id', (req, res) => {
    try {
        res.status(200).json(DisorderModel.getById(req.params.id))
    } catch (err) {
        manageAllErrors(res, err)
    }
})

router.post('/', (req, res) => {
    try {
        const disorder = DisorderModel.create({ ...req.body })
        res.status(201).json(disorder)
    } catch (err) {
        manageAllErrors(res, err)
    }
})

router.delete('/:id', (req, res) => {
    try {
        DisorderModel.delete(req.params.id)
        res.status(204).send()
    } catch (err) {
        manageAllErrors(res, err)
    }
})

module.exports = router

