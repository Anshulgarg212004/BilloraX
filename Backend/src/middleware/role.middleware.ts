
import type { Request, Response, NextFunction } from 'express';

import type { BusinessRole } from '../models/business.model';

export const requireRole = (...allowedRoles: BusinessRole[]) => {
  return (
    _req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const userRole = res.locals.businessRole as
      | BusinessRole
      | undefined;

    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to perform this action',
      });
    }

    next();
  };
};
