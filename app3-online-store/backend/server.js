const express = require('express'); const fs = require('fs'); const path = require('path'); const cors = require('cors');
const app = express(); app.use(cors()); app.use(express.json());
const P = path.join(__dirname,'products.json');
app.get('/api/products', (req,res)=> res.json(JSON.parse(fs.readFileSync(P))));
app.listen(5301, ()=> console.log('Store backend on 5301'));