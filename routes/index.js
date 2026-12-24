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
  let token = req.query.token ?? req.cookies.token
  let decoded;
  try{
    decoded = JWT.verify(token, secret)
    console.log(decoded)
    if(decoded.Password !== "" && req.cookies.password !== decoded.Password)
    {
      res.cookie("token", req.query.token)
      return res.render('auth', {'error' : ''})
    }
  }catch (err)
  {
    console.log(err)
    return res.render('failed', {error: "Invalid token!", fullError: "The token passed either is invalid or doesn't exist!"})
  }


  res.render('gift', {
    theme: 'winter',
    gifter: decoded.Gifter,
    recipient: decoded.Recipient,
    giftImage: decoded.GiftLogo,
    link: decoded.Link,
    code: decoded.Code,
    message: decoded.Message
  });
});

module.exports = router;
