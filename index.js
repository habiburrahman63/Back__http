const express = require("express");
const homeControlars = require("./controlars/homeControlars");
const middleWare = require("./middleWare/middleWere");

const app = express();

app.use("/home", middleWare, homeControlars);

app.listen(5000, () => {
  console.log("Server Running");
});
