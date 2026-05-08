import express from 'express';
import fs from 'fs'
const app = express();

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
  let allItems=JSON.parse(fs.readFileSync('./data.json', 'utf8'))

app.use(express.json());
app.get('/', (req, res) => {
  res.json(allItems)

})
app.post('/new-item',(req,res)=>{
  const newItem={
    id:Date.now(),
    name:req.body.name,
    description:req.body.description
  }
  allItems.push(newItem)
  fs.writeFileSync('./data.json',JSON.stringify(allItems,null,2))
  
res.json(newItem)
})
app.put('/update-item/:id',(req,res)=>{
  const id=+req.params.id
  const item=allItems.find(item=>item.id===id)
item.name=req.body.name || item.name
item.description=req.body.description || item.description

fs.writeFileSync('./data.json',JSON.stringify(allItems))
  res.json(item)
})

app.delete('/delete-item/:id',(req,res)=>{
  const id=+req.params.id
  allItems=allItems.filter(item=>item.id!==id)
  fs.writeFileSync('./data.json',JSON.stringify(allItems))
  res.status(200).send(` item with ID ${id} deleted`)
})


;
