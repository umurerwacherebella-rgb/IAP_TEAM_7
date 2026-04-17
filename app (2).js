import express from 'express';
import authroute from './routes/authroute.js'

const app = express ();
const PORT = 3000

app.use(express.json());
app.use('/',authroute)


app.listen(PORT, () => {
console.log("server running!!")

});