const express = require('express');
const app = express();
app.get('/',(req,res) => res.send('Deploywatch is running'));
app.get('/',(req,res) => res.send('Deploywatch version 2 is running'));
app.get('/health',(req,res) => res.json({status:'ok'}));
app.listen(3000,() => console.log('Listening on 3000'));
