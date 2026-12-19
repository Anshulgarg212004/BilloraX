
import { Router } from 'express';

import {register,login,logout,} from '../controllers/auth.controller';
import { validate } from '../middleware/validate.middleware';
import {registerSchema,loginSchema,} from '../validators/auth.validator';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();


router.post('/register',validate(registerSchema),register);
router.post('/login',validate(loginSchema),login);
router.post('/logout', authenticate, logout);

export default router;
