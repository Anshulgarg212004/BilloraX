
import type { Request, Response } from 'express';
import Business from '../models/business.model';

export const createBusiness = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = res.locals.userId;

    const {
      name,
      email,
      phone,
      address,
      gstNumber,
    } = req.body;

    const business = await Business.create({
      name,
      owner: userId,

      members: [
        {
          user: userId,
          role: 'admin',
        },
      ],

      email: email || undefined,
      phone: phone || undefined,
      address: address || undefined,
      gstNumber: gstNumber || undefined,
    });

    return res.status(201).json({
      success: true,
      message: 'Business created successfully',
      business: {
        id: business._id,
        name: business.name,
        owner: business.owner,
        members: business.members,
        email: business.email,
        phone: business.phone,
        address: business.address,
        gstNumber: business.gstNumber,
        createdAt: business.createdAt,
      },
    });
  } catch (error) {
    console.error('Create business error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to create business',
    });
  }
};



export const getMyBusinesses = async (
  _req: Request,
  res: Response
) => {
  try {
    const userId = res.locals.userId;

    const businesses = await Business.find({
      'members.user': userId,
    })
      .select('name email phone address gstNumber owner members createdAt')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: businesses.length,
      businesses,
    });
  } catch (error) {
    console.error('Get businesses error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch businesses',
    });
  }
};

