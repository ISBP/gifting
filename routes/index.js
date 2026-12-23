var express = require('express');
var router = express.Router();
var JWT = require('jsonwebtoken');

const secret = process.env.SECRET;
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/create-gift', function(req, res, next) {
  res.render('create', { title: 'Express' });
});

router.get('/gift', function(req, res, next) {
  let decoded;
  try{
    decoded = JWT.verify(req.query.token, secret)
  }catch (err)
  {
    return res.render('failed', {error: "Invalid token!", fullError: "The token passed either is invalid or doesn't exist!"})
  }


  res.render('gift', {
    theme: 'winter',
    gifter: decoded.Gifter,
    giftImage: decoded.GiftLogo
  });
});

module.exports = router;
