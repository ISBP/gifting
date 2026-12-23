var express = require('express');
var router = express.Router();
let JWT = require('jsonwebtoken')
const secret = process.env.SECRET;

/* GET users listing. */
router.get('/generate-link', function(req, res, next) {

  console.log(req.query)
  let json = {
    "Gifter": req.query.Gifter,
    "Recipient": req.query.Recipient,
    "GiftLogo": req.query.GiftLogo,
    "Link": req.query.Link,
    "Code": req.query.Code,
    "Password": req.query.Password,
    "Message": req.query.Message.trim()
  }

  let link =  process.env.URL + "/gift?token="+JWT.sign(json, secret, {expiresIn: '7d'});
  console.log(link)
  res.render('generated', {'link': link});
});

router.get('/authenticate', function(req, res, next) {
  let token = req.query.token ?? req.cookies.token;

  try{
    let decoded = JWT.decode(token, secret)
    if(decoded.Password === req.query.Password){
      res.cookie("password", req.query.Password)
      return res.redirect('/gift')
    }else{return res.render('auth', {'error' : "Invalid password!"})}
  }catch (e) {
    return res.render('auth', {'error' : "An error has occurred!"});
  }
});

module.exports = router;
