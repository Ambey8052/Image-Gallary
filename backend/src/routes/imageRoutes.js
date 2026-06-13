import { Router } from 'express';
import { createImage, deleteImage, getImages } from '../controllers/imageController.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.get('/', getImages);
router.post('/', upload.single('image'), createImage);
router.delete('/:id', deleteImage);

export default router;
