import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import Image from '../models/Image.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../../uploads');

export const getImages = async (req, res, next) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    next(error);
  }
};

export const createImage = async (req, res, next) => {
  try {
    const { title } = req.body;
    const file = req.file;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    if (!file) {
      return res.status(400).json({ message: 'Image file is required' });
    }

    const image = await Image.create({
      title: title.trim(),
      imagePath: `/uploads/${file.filename}`,
      originalName: file.originalname,
    });

    res.status(201).json(image);
  } catch (error) {
    next(error);
  }
};

export const deleteImage = async (req, res, next) => {
  try {
    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: 'Image not found' });
    }

    const filePath = path.join(uploadsDir, path.basename(image.imagePath));

    try {
      await fs.unlink(filePath);
    } catch (fileError) {
      if (fileError.code !== 'ENOENT') {
        throw fileError;
      }
    }

    await image.deleteOne();

    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    next(error);
  }
};
