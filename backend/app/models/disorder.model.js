const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Disorder', {
  id: Joi.number().integer().required(),
  name: Joi.string().required(),
  hidden: Joi.boolean(),
})
