const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('GameSessionResult', {
  gameId: Joi.number().required(),
  childId: Joi.number().required(),
  cameraPics: Joi.array().items(Joi.string()).required(),
  movementPicsId: Joi.array().items(Joi.number()).required(),
  feedback: Joi.string(),
})
