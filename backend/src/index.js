import express from 'express';
import "dotenv/config";

const app = express();
const PORT = process.env.PORT

console.log(process.env.MONGO_URI)

app.listen(PORT, () => 
  console.log("server is up and running on PORT:", PORT));
