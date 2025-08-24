import Router from 'express';
import { verifyToken } from '../middlewares/authMiddleware';
import { fetchAllContacts, addContact } from '../controllers/contactsController';

const router = Router();

router.get('/', verifyToken, fetchAllContacts);
router.post('/', verifyToken, addContact);

export default router;