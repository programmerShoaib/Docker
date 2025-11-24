const express=require('express'); const fs=require('fs'); const path=require('path'); const cors=require('cors'); const marked=require('marked');
const app=express(); app.use(cors()); app.use(express.json());
const P=path.join(__dirname,'posts.json'); function read(){ return JSON.parse(fs.readFileSync(P)); } function write(d){ fs.writeFileSync(P, JSON.stringify(d,null,2)); }
app.get('/api/posts', (req,res)=> res.json(read()));
app.post('/api/posts', (req,res)=>{ const p={id:Date.now().toString(),title:req.body.title,content:req.body.content}; const arr=read(); arr.unshift(p); write(arr); res.status(201).json(p); });
app.get('/api/posts/:id/html', (req,res)=>{ const post = read().find(x=>x.id===req.params.id); if(!post) return res.sendStatus(404); res.send(marked.parse(post.content)); });
app.listen(5501, ()=> console.log('Blog backend 5501'));