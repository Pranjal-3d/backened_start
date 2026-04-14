require('dotenv').config()
const express = require('express')
const fs = require('fs');
const app = express()

const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('pranjalcom')
})

app.get('/login',(req,res)=>{
    res.send('<h1>please login at chai aur code<h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h2>qwerty</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
});

// Create and write to README.md
const readmeContent = '# Project Title\n\n## Description\n\nThis is a sample README file for the project.\n\n## Installation\n\nTo install the project, run the following command: \n\n```
npm install\n```
\n## Usage\n\nTo start the server, run: \n\n```
npm start\n```
';

fs.writeFile('README.md', readmeContent, (err) => {
  if (err) throw err;
  console.log('README.md has been created and written to.');
});