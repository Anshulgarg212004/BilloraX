
import type { Request, Response } from 'express';
import Business from '../models/business.model';
import { updateBusinessSchema } from '../validators/business.validator';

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




export const getBusinessById = async (
  _req: Request,
  res: Response
) => {
  try {
    const businessId = res.locals.businessId;

    const business = await Business.findById(businessId)
      .select(
        'name email phone address gstNumber owner members createdAt updatedAt'
      );

    if (!business) {
      return res.status(404).json({
        success: false,
        message: 'Business not found',
      });
    }

    return res.status(200).json({
      success: true,
      business,
    });
  } catch (error) {
    console.error('Get business error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch business details',
    });
  }
};



export const updateBusiness = async (
  req: Request,
  res: Response
) => {
  try {
    const businessId = res.locals.businessId;

    const business = await Business.findById(businessId);

    if (!business) {
      return res.status(404).json({
        success: false,
        message: 'Business not found',
      });
    }

    const {
      name,
      email,
      phone,
      address,
      gstNumber,
    } = req.body;

    if (name !== undefined) business.name = name;
    if (email !== undefined) business.email = email || undefined;
    if (phone !== undefined) business.phone = phone || undefined;
    if (address !== undefined) business.address = address || undefined;
    if (gstNumber !== undefined) business.gstNumber = gstNumber || undefined;

    await business.save();

    return res.status(200).json({
      success: true,
      message: 'Business updated successfully',
      business,
    });
  } catch (error) {
    console.error('Update business error:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to update business',
    });
  }
};
