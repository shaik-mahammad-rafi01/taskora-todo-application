import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
    process.env.DATABASE_URL as string,
    {
        dialect: "postgres",
        logging: false,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false,
            },
        },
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