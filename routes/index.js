var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница tiramisu */
router.get('/tiramisu', function(req, res, next) {
    res.render('dessert', {
        title: "Dessert Tiramisu",
        picture: "images/tiramisu.jpg",
        desc: "Нежный, итальянский, десерт, кофе, маскарпоне, крем, печенье, какао, сладкий, воздушный, ароматный, слои, шоколад, вкус, классический, прохладный, сливочный, мягкий, популярный, традиционный."
    });
});
/* Страница brownie */
router.get('/brownie', function(req, res, next) {
    res.render('dessert', {
        title: "Dessert Brownie",
        picture: "images/brownie.jpg",
        desc: "Шоколадный, пирог, плотный, сладкий, какао, крем, десерт, орехи, кусочки, вкус, аромат, мягкий, теплый, выпечка, глазурь, насыщенный, сочный, любимый, домашний, аппетитный."
    });
});
/* Страница Cheesecake */
router.get('/cheesecake', function(req, res, next) {
    res.render('dessert', {
        title: "Dessert Cheesecake",
        picture: "images/cheesecake.jpg",
        desc: "Сливочный, сырный, пирог, нежный, крем, основа, печенье, ваниль, ягоды, шоколад, карамель, десерт, сладкий, мягкий, воздушный, легкий, ароматный, вкусный, сочный, праздничный."
    });
});

module.exports = router;