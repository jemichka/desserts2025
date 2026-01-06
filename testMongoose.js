const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const cakeSchema = new mongoose.Schema({ 
  name: String 
});

cakeSchema.methods.show = function () {
  console.log(`${this.name} — у нас прямо сейчас!`);
};

const Cake = mongoose.model('Desserts', cakeSchema);

const tiramisu = new Cake({ name: 'Dessert Tiramisu' });
tiramisu.save().then(() => {
  console.log('Дессерт сохранён!');
  tiramisu.show();  // ← вот здесь сработает наш метод
});
