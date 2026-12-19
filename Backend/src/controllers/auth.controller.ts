
import type { Request, Response } from 'express';
import { randomUUID } from 'crypto';

import User from '../models/user.model';
import Session from '../models/session.model';

import {
  hashPassword,
  comparePassword,
} from '../utils/password';

import { generateAccessToken } from '../utils/token';

// REGISTER
export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);

    return res.status(500).json({
      success: false,
      message: 'Registration failed',
    });
  }
};

// LOGIN
export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isPasswordValid = await comparePassword(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const tokenId = randomUUID();

    const expiresAt = new Date(
      Date.now() + 60 * 60 * 1000
    );

    await Session.create({
      user: user._id,
      tokenId,
      expiresAt,
      userAgent: req.get('user-agent'),
      ipAddress: req.ip,
    });

    const accessToken = generateAccessToken(
      user._id.toString(),
      tokenId
    );

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      accessToken,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Login error:', error);

    return res.status(500).json({
      success: false,
      message: 'Login failed',
    });
  }
};




export const logout = async (
  _req: Request,
  res: Response
) => {
  try {
    const sessionId = res.locals.sessionId;

    await Session.findOneAndUpdate(
      {
        tokenId: sessionId,
        user: res.locals.userId,
        revokedAt: null,
      },
      {
        revokedAt: new Date(),
      }
    );

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    console.error('Logout error:', error);

    return res.status(500).json({
      success: false,
      message: 'Logout failed',
    });
  }
};
