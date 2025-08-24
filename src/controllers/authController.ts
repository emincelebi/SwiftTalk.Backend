import { Request, Response } from "express";
import bcrypt from 'bcrypt';
import pool from '../models/db';
import jwt from 'jsonwebtoken';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || '';

export const register = async (req: Request, res: Response) => {
    // 1. kullanıcıdan username, email ve password bilgilerini al
    // 2. veritabanında kullanıcı var mı diye kontrol et
    // 3. hata varsa hata mesajı döndür, yoksa mesaj ile kullanıcıyı döndür
    const { username, email, password } = req.body;
    try {
        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ error: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        const result = await pool.query(
            "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *",
            [username, email, hashedPassword]
        );
        const user = result.rows[0];
        const token = jwt.sign({ id: user.id }, JWT_SECRET, {
            expiresIn: '1h'
        });
        let finalResult = { ...user, token };

        res.status(201).json({
            user: finalResult
        })
    } catch (error) {
        res.status(500).json({
            error: "Error registering user" + error,
        });
    }
};

export const login = async (req: Request, res: Response): Promise<any> => {
    const { email, password } = req.body;
    try {
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );
        const user = result.rows[0];
        if (!user) {
            return res.status(400).json({ error: "Invalid credentials" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ error: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user.id }, JWT_SECRET, {
            expiresIn: '1h'
        });

        let finalResult = { ...user, token };
        console.log(finalResult);
        res.status(200).json({
            user: finalResult
        });

    } catch (error) {
        res.status(500).json({
            error: "Error login user: " + error,
        });
    }

};