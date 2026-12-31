const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('MovementResult', {
  id: Joi.number().integer().required(),
  movementId: Joi.number().integer().required(),
  score: Joi.number().required(),
})
