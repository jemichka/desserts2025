var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Тирамису*/
router.get('/tiramisu', function(req, res, next) {
    res.send("<h1>Страница дессерта Tiramisu</h1>")
});
/* Страница Брауни */
router.get('/nbrownieike', function(req, res, next) {
    res.send("<h1>Страница дессерта Brownie</h1>")
});

/* Страница Чизкейка */
router.get('/cheesecake', function(req, res, next) {
    res.send("<h1>Страница дессерта Cheesecake</h1>")
});
module.exports = router;
