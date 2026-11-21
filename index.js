import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import booksRouter from "./routes/books.router.js";
import authRouter from "./routes/auth.router.js";
import productsRouter from "./routes/products.router.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bienvenido a mi API");
});

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/api/books", booksRouter);
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});


