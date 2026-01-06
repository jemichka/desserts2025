const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const cake = mongoose.model('Desserts', { name: String });

const tiramisu = new cake({ name: 'tiramisu' });

tiramisu.save().then(() => console.log('Дессерт сохранён!)'));

