import express from 'express'

const app = express();


app.get('/', (req, res) => res.send("Hello Digital Daddy"))


app.listen(5000, ()=> console.log('Server is running on PORT 5000'))