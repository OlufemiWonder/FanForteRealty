import express from "express";
import pool from "./config/db.mjs";
import bodyParser from "body-parser";
import { userController } from "./controllers/userController.mjs";

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const userControl = new userController();
// app.use(bodyParser);

app.get("/health", async (req, res) => {
    const result = await pool.query("SELECT NOW()");
    res.json({ status: "ok", time: result.rows[0].now });
});

app.route("/users/create").post(userControl.createNewUser);
app.get("/users/create", userControl.createNewUser);
// app.post("/users/create", userController.createNewUser);

export default app;