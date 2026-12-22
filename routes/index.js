var express = require('express');
var router = express.Router();
var JWT = require('jsonwebtoken');

const token = process.env.SECRET;
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/gift', function(req, res, next) {
  let decoded;
  try{
    decoded = JWT.verify(req.query.token, token)
  }catch (err)
  {
    return res.render('failed', {error: "Invalid token!", fullError: "The token passed either is invalid or doesn't exist!"})
  }


  res.render('gift', { theme: 'winter', gifter: 'pbsi', giftImage: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpisces.bbystatic.com%2Fimage2%2FBestBuy_US%2Fimages%2Fproducts%2F1835%2F1835028cv1a.jpg&f=1&nofb=1&ipt=aa6ba592c051ca9d53fb3c4c93d1fc17e2222d27703d54701145854c5bf5481b&ipo=images" });
});

module.exports = router;
