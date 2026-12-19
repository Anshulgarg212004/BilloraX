
import { Router } from 'express';

import { createBusiness ,getMyBusinesses} from '../controllers/business.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createBusinessSchema } from '../validators/business.validator';


const router = Router();


router.post('/',authenticate,validate(createBusinessSchema),createBusiness);
router.get('/',authenticate,getMyBusinesses);

export default router;
