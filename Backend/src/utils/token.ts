
import jwt from 'jsonwebtoken';

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not configured');
  }

  return secret;
};

export const generateAccessToken = (
  userId: string,
  tokenId: string
): string => {
  return jwt.sign(
    {
      userId,
      tokenId,
    },
    getJwtSecret(),
    {
      expiresIn: '1h',
    }
  );
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, getJwtSecret());
};
