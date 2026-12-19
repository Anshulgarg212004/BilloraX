
import mongoose, { Schema, Document, Types } from 'mongoose';

export type BusinessRole = 'admin' | 'manager' | 'staff';

interface IBusinessMember {
  user: Types.ObjectId;
  role: BusinessRole;
}

export interface IBusiness extends Document {
  name: string;
  owner: Types.ObjectId;
  members: IBusinessMember[];
  email?: string;
  phone?: string;
  address?: string;
  gstNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

const businessSchema = new Schema<IBusiness>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    members: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },

        role: {
          type: String,
          enum: ['admin', 'manager', 'staff'],
          default: 'staff',
        },
      },
    ],

    email: {
      type: String,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    gstNumber: {
      type: String,
      uppercase: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Business = mongoose.model<IBusiness>(
  'Business',
  businessSchema
);

export default Business;
