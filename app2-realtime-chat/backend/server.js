const express = require('express'); const http = require('http'); const { Server } = require('socket.io');
const app = express(); const server = http.createServer(app); const io = new Server(server, {cors:{origin:'*'}});
io.on('connection', socket =>{ console.log('conn', socket.id); socket.on('message', msg => io.emit('message', msg)); });
app.get('/', (req,res)=> res.sendFile(__dirname + '/index.html'));
server.listen(5201, ()=> console.log('Chat server on 5201'));