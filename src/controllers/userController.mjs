import { createUser } from "../models/user.model.mjs";
// import { Request, Response } from "express";

export class userController {
    async createNewUser (req, res) {
        const { email, passwordHash, fullName } = req.body || req.query || { undefined, undefined, undefined };
        
        let savedUser = await createUser({ email, passwordHash, fullName });

        if (savedUser) {
            res.json(savedUser);
        }
        res.send("Something went wrong. Check and try again");
    }
}