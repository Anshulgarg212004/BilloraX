
import { Router } from 'express';

import { createBusiness ,getMyBusinesses,getBusinessById,updateBusiness} from '../controllers/business.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createBusinessSchema, updateBusinessSchema } from '../validators/business.validator';
import { requireBusinessAccess } from '../middleware/business.middleware';
import { requireRole } from '../middleware/role.middleware';


const router = Router();


router.post('/',authenticate,validate(createBusinessSchema),createBusiness);
router.get('/',authenticate,getMyBusinesses);
router.get('/:businessId',authenticate,requireBusinessAccess,getBusinessById);
router.patch('/:businessId',authenticate,requireBusinessAccess,requireRole('admin'),validate(updateBusinessSchema),updateBusiness);


export default router;
