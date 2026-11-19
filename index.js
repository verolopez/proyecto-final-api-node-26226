import express from "express";
import dotenv from "dotenv";
import cors from "cors";
//import router from "./routes/index.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Bienvenido a mi API");
});
//console.log(process.env.PORT);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
