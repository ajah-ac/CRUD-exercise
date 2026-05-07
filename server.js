import express from 'express';
const app = express();
const {fs}=express
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
app.use(express.json());
app.get('/', (req, res) => {
  const allItems=fs.readFile('./data.json')
  const repsonese=JSON.parse(allItems)
  res.json(repsonese)

});