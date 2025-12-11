const express=require('express');
const app=express();
app.use(express.json());
app.use(express.static('public'));
app.get('/api/hello',(req,res)=>res.json({ok:true}));
module.exports=app;
