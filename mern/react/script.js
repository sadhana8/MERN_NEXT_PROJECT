const express = require('express');
const app = express();
app.use(function(req, res, next){
  console.log('middleware chalao');
  next();
});

app.use(function(req, res, next){
  console.log('middleware dusra  chalao');
  next();
});


app.get("/", function (req, res) {
  res.send("hello sadhana");
});

app.get("/about", function (req, res) {
  res.send("about page h ye");
});

app.listen(3000);