import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
    process.env.DATABASE as string,
    process.env.USER as string,
    process.env.PASSWORD as string,
    {
        host: process.env.HOST,
        port: Number(process.env.DB_PORT) || 5432,
        dialect: "postgres",
    }
);

export const connectDatabase = async (): Promise<void> => {
    try {
        await sequelize.authenticate();
        console.log("PostgreSQL connected successfully!");
    } catch (error) {
        console.error("Unable to connect to database:", error);
        throw error;
    }
};

export default sequelize;