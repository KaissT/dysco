const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Program', {
  id: Joi.number().integer().required(),
  name: Joi.string().required(),
  image: Joi.string().allow('', null),
  targets: Joi.array().items(Joi.number().integer()).required(),
  defaultTime: Joi.number().integer().required(),
  movements: Joi.array().items(Joi.number().integer()).required(),
  ownerChildId: Joi.number().integer().allow(null),
})
