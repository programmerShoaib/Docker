const express=require('express'); const fs=require('fs'); const path=require('path'); const cors=require('cors');
const app=express(); app.use(cors()); app.use(express.json());
const P=path.join(__dirname,'entries.json');
function read(){ return JSON.parse(fs.readFileSync(P)); }
function write(d){ fs.writeFileSync(P, JSON.stringify(d,null,2)); }
app.get('/api/entries', (req,res)=> res.json(read()));
app.post('/api/entries', (req,res)=>{ const e={id:Date.now().toString(),...req.body}; const arr=read(); arr.push(e); write(arr); res.status(201).json(e); });
app.listen(5401, ()=> console.log('Expense backend 5401'));