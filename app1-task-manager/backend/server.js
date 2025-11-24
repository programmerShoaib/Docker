const express = require('express'); const fs = require('fs'); const path = require('path'); const cors = require('cors');
const app = express(); app.use(cors()); app.use(express.json());
const DATA = path.join(__dirname, 'tasks.json');
if(!fs.existsSync(DATA)) fs.writeFileSync(DATA, '[]');
function read(){ return JSON.parse(fs.readFileSync(DATA)); }
function writeData(d){ fs.writeFileSync(DATA, JSON.stringify(d,null,2)); }
app.get('/api/tasks', (req,res)=> res.json(read()));
app.post('/api/tasks', (req,res)=>{ const tasks = read(); const id = Date.now().toString(); const t = { id, title: req.body.title||'Untitled', status: 'todo', createdAt: new Date().toISOString() }; tasks.unshift(t); writeData(tasks); res.status(201).json(t); });
app.put('/api/tasks/:id', (req,res)=>{ const tasks=read(); const i=tasks.findIndex(x=>x.id===req.params.id); if(i===-1) return res.sendStatus(404); tasks[i]= {...tasks[i], ...req.body}; writeData(tasks); res.json(tasks[i]); });
app.delete('/api/tasks/:id', (req,res)=>{ let tasks=read(); tasks = tasks.filter(x=>x.id!==req.params.id); writeData(tasks); res.json({message:'deleted'}); });
app.listen(5101, ()=> console.log('Task Manager API running on 5101'));