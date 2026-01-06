const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Desserts = require('./models/dessert.js').Desserts



var desserts = new Desserts({
   title: "Dessert Tiramisu",
   nick: "tiramisu",

})
desserts.save();
