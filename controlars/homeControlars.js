const jwt = require("jsonwebtoken");

let homeControlars = (req, res) => {
  token = jwt.sign(
    {
      data: "javaScript",
    },
    "jhgjgjg",
    {
      expiresIn: "2h",
    },
  );

  console.log(token);
  //   res.json("Hello World");
};
module.exports = homeControlars;
