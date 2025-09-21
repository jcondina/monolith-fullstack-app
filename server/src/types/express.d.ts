// This file extends the Express Request, Response, and NextFunction types to include custom properties.

import * as express from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        // Add any other user properties you want to include
      };
    }
  }
}