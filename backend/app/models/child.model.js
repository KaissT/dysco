const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Child', {
  id: Joi.number().integer().required(),
  firstName: Joi.string().required(),
  pseudo: Joi.string().allow('', null),
  disorders: Joi.array().items(Joi.number().integer()).required(),
  photo: Joi.string().allow('', null),
  programs: Joi.array().items(Joi.number().integer()),
  timePerExercice: Joi.number(),
  history: Joi.array().items(Joi.number().integer()),
})

