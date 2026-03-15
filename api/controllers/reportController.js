import fs from 'fs/promises';
import path from 'path';
import * as reportService from '../services/reportService.js';

// 1. יצירת דיווח בודד מהטופס (Form)
export const createReport = async (req, res, next) => {
    try {
        // בטופס הנתונים מגיעים ב-req.body
        const reportData = {
            ...req.body,
            userId: req.user._id,
            sourceType: 'form'
        };
        const report = await reportService.createSingleReport(reportData);
        res.status(201).json(report);
    } catch (err) {
        next(err);
    }
};

// 2. ייבוא מקובץ CSV
export const importCsv = async (req, res, next) => {
    try {
        if (!req.files || !req.files.csvFile) {
            return res.status(400).json({ error: 'נא להעלות קובץ CSV' });
        }

        const file = req.files.csvFile;
        const uploadDir = path.join(process.cwd(), 'uploads');
        await fs.mkdir(uploadDir, { recursive: true });
        const tempPath = path.join(uploadDir, `temp_${Date.now()}_${file.name}`);

        await file.mv(tempPath);
        const content = await fs.readFile(tempPath, 'utf-8');
        
        const rows = content.split('\n')
            .map(row => row.trim())
            .filter(row => row.length > 0);

        // שליחה לסרוויס (ללא שורת הכותרת)
        await reportService.createReportsFromCsv(req.user._id, rows.slice(1));

        await fs.unlink(tempPath);
        res.status(201).json({ message: 'הייבוא מהקובץ בוצע בהצלחה' });
    } catch (err) {
        next(err);
    }
};

// 3. הצגת דיווחים (כדי שהראוטר לא יצעק)
export const getReports = async (req, res, next) => {
    try {
        // לוגיקה להבאת דיווחים...
        res.status(200).json({ message: "כאן יוצגו הדיווחים" });
    } catch (err) {
        next(err);
    }
};