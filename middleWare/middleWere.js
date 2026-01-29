const jwt = require("jsonwebtoken");

let middleWare = function (req, res, next) {
  const token = req.headers.authorization;

  jwt.verify(token, "jhgjgjg", function (err, decoded) {
    console.log(decoded);
    if (!err) {
      next();
    }
  });
};

module.exports = middleWare;
