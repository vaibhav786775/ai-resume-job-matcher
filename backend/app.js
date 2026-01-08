const express = require('express');
const cors = require('cors')

const app = express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res) =>{
  res.send("AI Resume Job Matcher API running 🚀");
})

module.exports = app