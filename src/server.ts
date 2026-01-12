import express from "express";
import { Application } from "express";
import dotenv from "dotenv";
dotenv.config();

const app: Application = express();
const port = process.env.PORT || "3000";
const hostBack = process.env.HOST_BACK || "localhost";

app.use(express.json());

app.listen(parseInt(port), hostBack, () => {
  console.log(`servidor corriendo en el puerto ${port}`);
});
