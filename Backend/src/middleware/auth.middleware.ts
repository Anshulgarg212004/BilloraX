
import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import Session from '../models/session.model';
import { verifyAccessToken } from '../utils/token';

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please login.',
      });
    }

    const token = authHeader.split(' ')[1];

    const decoded = verifyAccessToken(token);

    if (
      typeof decoded === 'string' ||
      !decoded.userId ||
      !decoded.tokenId
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid access token',
      });
    }

    const session = await Session.findOne({
      user: decoded.userId,
      tokenId: decoded.tokenId,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: 'Session expired. Please login again.',
      });
    }

    res.locals.userId = decoded.userId;
    res.locals.sessionId = decoded.tokenId;

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token. Please login again.',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Authentication failed',
    });
  }
};
