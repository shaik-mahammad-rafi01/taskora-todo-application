import { config } from "dotenv";
import express, { Request, Response } from "express";
import cors from "cors";
import sequelize from "./config/sequelize";
import { todoRouter } from "./src/routes/todoRoutes";
config();
const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT;

app.get("/", (request: Request, response: Response) => {
  response.send("Server is started");
});
app.use("/todos", todoRouter);

async function startServer() {
  try {
    await sequelize.authenticate();
    sequelize.sync();
    console.log("Database is connected");

    app.listen(port, () => {
      console.log(`server is stated on port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();