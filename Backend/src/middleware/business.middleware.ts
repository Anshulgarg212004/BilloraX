
import type { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';

import Business from '../models/business.model';

export const requireBusinessAccess = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const businessId = req.params.businessId;
    const userId = res.locals.userId;

    // Validate Business ID type
    if (typeof businessId !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Invalid business ID',
      });
    }

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(businessId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid business ID',
      });
    }

    // Check Business Membership
    const business = await Business.findOne({
      _id: businessId,
      'members.user': userId,
    });

    if (!business) {
      return res.status(403).json({
        success: false,
        message: 'You do not have access to this business',
      });
    }

    // Find User Role
    const membership = business.members.find(
      (member) => member.user.toString() === userId
    );

    if (!membership) {
      return res.status(403).json({
        success: false,
        message: 'Business membership not found',
      });
    }

    // Store Business Information
    res.locals.businessId = business._id.toString();
    res.locals.businessRole = membership.role;

    next();
  } catch (error) {
    console.error('Business access error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to verify business access',
    });
  }
};
