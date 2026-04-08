import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();


const DB_PORT = process.env.DB_PORT ? process.env.DB_PORT : "0000";


export const pool = new Pool ({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: parseInt(DB_PORT),
});

export const verifyConnection = async () => {
    try {
        const client = await pool.connect();
        console.log("Connected to Postgres");
        client.release();
    } catch(error) {
        console.error(`Error connecting to database: ${error}`);
    }
}


export const createTable = async () => {
    try {
        await pool.query("CREATE TABLE IF NOT EXISTS users (username VARCHAR(255) NOT NULL, password VARCHAR(255) NOT NULL);");
        console.log("Table created / exists");
    } catch(error) {
        console.log(error);
    }
}