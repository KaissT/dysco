const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Movement', {
  id: Joi.number().integer().required(),
  name: Joi.string().required(),
  image: Joi.string(),
})
