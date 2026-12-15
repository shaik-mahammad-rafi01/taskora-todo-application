import express from "express";
import { Request, Response } from "express";
import { config } from "dotenv";
import sequelize from "./config/sequelize";
config();
const app = express();

const port = process.env.PORT;

app.get("/", (request: Request, response: Response) => {
  response.send("Server is started");
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database is connected");

    app.listen(port, () => {
      console.log(`server is stated on port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();