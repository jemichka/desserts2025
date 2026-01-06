var express = require('express');
var router = express.Router();
var Desserts = require('../models/dessert').Desserts;
var checkAuth = require("../middlewares/checkAuth.js");
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с desserts');
});
/* Страница дессертов */
router.get("/:nick", checkAuth, async function(req, res, next) {

   var desserts = await Desserts.find({nick: req.params.nick});
   console.log(desserts)
   if(!desserts.length) return next(new Error("У нас нет такого дессерта("))
       var dessert = desserts[0];
       res.render('dessert', {
           title: dessert.title,
           picture: dessert.avatar,
           desc: dessert.desc
       })
});
module.exports = router;