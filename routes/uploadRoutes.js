// routes/uploadRoutes.js
import express from 'express';
import multer from 'multer';
import xlsx from 'xlsx';
import File from '../models/file.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', verifyToken, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileBuffer = req.file.buffer;
    const workbook = xlsx.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(sheet);

    // Save file upload info to DB
      await File.create({
      name: req.file.originalname,
      user: req.user.userId   // This line must have a valid user ID
    });

    res.json({ data: jsonData });
  } catch (err) {
    console.error('❌ Upload error:', err.message);
    res.status(500).json({ error: 'Upload failed on server' });
  }
});

export default router;
