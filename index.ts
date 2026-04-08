import express, { type Request, type Response, type NextFunction } from "express";
import dotenv from "dotenv"
const bcrypt = require("bcrypt");
import { verifyConnection, pool, createTable }  from "./src/db.ts";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT;
const saltRounds = 10;



verifyConnection();
createTable();

app.post("/signup", async (req: Request, res: Response) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        await pool.query("INSERT INTO users VALUES($1, $2)", [username, hashedPassword]);
        res.send(`${username} signed up successfully`);
    } catch(error) {
        res.send(`Error signing up user: ${error}`);
    }
})

app.post("/login", async (req: Request, res: Response, next: NextFunction) => {
    const { username, password } = req.body;
    try {
        const result = await pool.query("SELECT password FROM users WHERE username = ($1)", [username]);
        const hashedPassword = result.rows[0].password;
        const check = await bcrypt.compare(password, hashedPassword);
        if (check) {
            res.send("Logged in successfully");
            next();
        } else {
            res.send("Invalid username / password");
        }
    } catch(error) {
        res.send(`Error trying to login, please try again`);
    }
})

app.get("/users", async (req: Request, res: Response) => {
    try {
        const users = await pool.query("SELECT * FROM users;");
        res.send(users);
    } catch(error) {
        res.send(`Error retrieving users: ${error}`);
    }
})


app.listen(PORT ,() => {
    console.log(`Server listening on port ${PORT}`);
});
