import express from 'express';
import jwt from 'jsonwebtoken';

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

interface authRequest extends express.Request {
  user?: any;
}

export const authMiddleware = (req: authRequest, res: express.Response, next: express.NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Failed to authenticate token' });
        }

        req.user = decoded;
        next();
    });
};

export function validateLogin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const { email, password } = req.body as { email?: unknown; password?: unknown };

  if (typeof email !== 'string' || email.trim() === '') {
    return res.status(400).json({ error: 'email is required and must be a string' });
  }

  if (typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({ error: 'password is required and must be a string' });
  }

  next();
}

export function validateRegistration(req: express.Request, res: express.Response, next: express.NextFunction) {
  const { name, email, password } = req.body as {
    name?: unknown;
    email?: unknown;
    password?: unknown;
  };

  if (typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ error: 'name is required (min 2 chars)' });
  }

  if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'valid email is required' });
  }

  if (typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ error: 'password is required (min 6 chars)' });
  }

  next();
}