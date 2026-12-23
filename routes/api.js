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


  res.send("https://gift.pbsi.xyz/gift?token="+JWT.sign(json, secret, {expiresIn: '7d'}));
});

module.exports = router;
