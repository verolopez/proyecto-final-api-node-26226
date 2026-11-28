import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./routes/auth.router.js";
import productsRouter from "./routes/products.router.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/",  (req, res) => {
  res.send("Welcome to the API server");
});

app.use((req, res, next) => {
  //console.log(`${req.method} ${req.url} `);    
  next();
});

app.use("/api/auth", authRouter);

app.use("/api/products", productsRouter);

//routes not found
app.use((req, res, next) => {
  res.status(404).json({
     status: 'error',
     message: `${req.method} ${req.url}  Route not found`
  })
});

// Manejador general de errores
app.use((err,req, res, next) => {
     res.status(err.statusCode || 500).json({
     status: 'error',
     message: err.message || 'Internal Server Error. Please contact support if the problem persists.'
 })
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server listen at port ${PORT}`);
});


