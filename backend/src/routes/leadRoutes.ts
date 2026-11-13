import { Router } from 'express';
import { createLead } from '../controllers/leadController';

const router = Router();

// Create a new CRM lead and trigger n8n automation
router.post('/', createLead);

export default router;

