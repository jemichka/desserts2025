var mongoose = require('mongoose')
var Schema = mongoose.Schema

var dessertsSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  desc: String,
  created: {
    type: Date,
    default: Date.now
  }
})

module.exports.Desserts = mongoose.model("Desserts", dessertsSchema);