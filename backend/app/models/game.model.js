const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Game', {
  id: Joi.number().integer().required(),
  programId: Joi.number().integer().required(),
  date: Joi.date().required(),
  score: Joi.number().required(),
  timer: Joi.number().required(),
  scoreMax: Joi.number().required(),
  movementResults: Joi.array().items(Joi.number().integer()).required(),
})
